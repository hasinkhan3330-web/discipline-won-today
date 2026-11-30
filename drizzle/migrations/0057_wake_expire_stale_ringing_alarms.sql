CREATE OR REPLACE FUNCTION public.wake_expire_stale_alarms(_user_id uuid)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  expired_count integer := 0;
BEGIN
  UPDATE public.alarm_events
  SET status = 'expired'
  WHERE user_id = _user_id
    AND status IN ('ringing', 'scheduled')
    AND (
      (
        NOT is_test
        AND timezone IS NOT NULL
        AND local_date IS NOT NULL
        AND ((local_date + time '07:30:00') AT TIME ZONE timezone) <= clock_timestamp()
      )
      OR (
        is_test
        AND coalesce(first_ring_at, scheduled_for) <= clock_timestamp() - interval '1 hour'
      )
    );
  GET DIAGNOSTICS expired_count = ROW_COUNT;
  RETURN expired_count;
END;
$function$;

REVOKE ALL ON FUNCTION public.wake_expire_stale_alarms(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.wake_expire_stale_alarms(uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.wake_get_state()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE u uuid:=auth.uid(); a public.alarms; e public.alarm_events; z text;
BEGIN
  IF u IS NULL THEN RAISE EXCEPTION 'not authenticated' USING ERRCODE='42501'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(u::text,74011));
  PERFORM public.wake_expire_stale_alarms(u);
  SELECT * INTO a FROM public.alarms WHERE user_id=u AND label='AXEN Wake Protocol' ORDER BY created_at LIMIT 1;
  SELECT reward_timezone INTO z FROM public.profiles WHERE id=u;
  SELECT * INTO e FROM public.alarm_events WHERE user_id=u AND status IN ('ringing','scheduled') AND (status='ringing' OR scheduled_for<=now()) ORDER BY CASE status WHEN 'ringing' THEN 0 ELSE 1 END,scheduled_for LIMIT 1 FOR UPDATE;
  IF e.id IS NOT NULL AND e.status='scheduled' THEN
    UPDATE public.alarm_events SET status='ringing',first_ring_at=now(),next_push_at=now() WHERE id=e.id;
    INSERT INTO public.wake_delivery_log(event_id,kind) VALUES(e.id,'ringing');
  END IF;
  IF e.id IS NOT NULL AND e.question_id IS NULL THEN
    PERFORM public.wake_issue_question(e.id);
  END IF;
  RETURN jsonb_build_object(
    'server_now',now(),
    'local_date',(now() AT TIME ZONE z)::date,
    'timezone',z,
    'settings',CASE WHEN a.id IS NOT NULL THEN jsonb_build_object('alarm_id',a.id,'time',a.time,'sleep_time',a.sleep_recommendation,'enabled',a.is_active,'repeat_daily',a.wake_repeat_daily,'tone',a.tone,'mode',a.challenge_type,'difficulty',a.wake_difficulty,'next_fire_at',a.wake_next_fire_at) ELSE NULL END,
    'event',public.wake_event_payload(coalesce(e.id,(SELECT id FROM public.alarm_events WHERE user_id=u AND status='solved' ORDER BY solved_at DESC LIMIT 1)))
  );
END;
$function$;

CREATE OR REPLACE FUNCTION public.wake_save_settings(_time time without time zone, _sleep time without time zone, _tone text, _mode text, _enabled boolean, _repeat boolean, _difficulty smallint)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE u uuid:=auth.uid(); a public.alarms; z text; at_time timestamptz; saved timestamptz;
BEGIN
  IF u IS NULL THEN RAISE EXCEPTION 'not authenticated' USING ERRCODE='42501'; END IF;
  IF _mode NOT IN ('math','science','shake','typing','tiles') OR _difficulty NOT BETWEEN 1 AND 3 OR _tone NOT IN ('superloud','scariest','techno','meduzza','classic','morning','retro','emergency','modern','oppenheimer') THEN
    RAISE EXCEPTION 'invalid settings';
  END IF;
  IF _mode='science' AND (SELECT count(*) FROM public.quiz_questions WHERE wake_only AND is_active AND subject='science' AND fact_source IS NOT NULL)<400 THEN
    RAISE EXCEPTION 'Science bank is not ready. Use Math for now';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(u::text,74011));
  PERFORM public.wake_expire_stale_alarms(u);
  IF EXISTS(SELECT 1 FROM public.alarm_events WHERE user_id=u AND status='ringing') THEN
    RAISE EXCEPTION 'Solve the ringing alarm before changing settings';
  END IF;
  SELECT reward_timezone INTO z FROM public.profiles WHERE id=u;
  IF EXISTS(SELECT 1 FROM public.alarm_events WHERE user_id=u AND status='scheduled' AND scheduled_for<=now()) THEN
    RAISE EXCEPTION 'Your alarm is due. Solve it before changing settings';
  END IF;
  SELECT * INTO a FROM public.alarms WHERE user_id=u AND label='AXEN Wake Protocol' ORDER BY created_at LIMIT 1 FOR UPDATE;
  at_time:=CASE WHEN _enabled THEN public.wake_next_fire(_time,z) ELSE NULL END;
  saved:=CASE WHEN a.time=_time AND a.is_active=_enabled AND a.wake_repeat_daily=_repeat AND a.wake_timezone=z AND a.tone=_tone AND a.challenge_type=_mode AND a.wake_difficulty=_difficulty THEN coalesce(a.wake_saved_at,now()) ELSE now() END;
  IF a.id IS NULL THEN
    INSERT INTO public.alarms(user_id,time,label,tone,days,challenge_type,is_active,sleep_recommendation,recovery_enabled,wake_repeat_daily,wake_difficulty,wake_next_fire_at,wake_saved_at,wake_timezone)
    VALUES(u,_time,'AXEN Wake Protocol',_tone,'{0,1,2,3,4,5,6}',_mode,_enabled,_sleep,_enabled,_repeat,_difficulty,at_time,saved,z)
    RETURNING * INTO a;
  ELSE
    UPDATE public.alarms
    SET time=_time,tone=_tone,challenge_type=_mode,is_active=_enabled,sleep_recommendation=_sleep,recovery_enabled=_enabled,wake_repeat_daily=_repeat,wake_difficulty=_difficulty,wake_next_fire_at=at_time,wake_saved_at=saved,wake_timezone=z
    WHERE id=a.id
    RETURNING * INTO a;
  END IF;
  UPDATE public.alarm_events SET status='expired' WHERE alarm_id=a.id AND status='scheduled' AND NOT is_test AND (scheduled_for IS DISTINCT FROM at_time);
  IF _enabled THEN PERFORM public.wake_create_occurrence(a.id); END IF;
  RETURN jsonb_build_object('alarm_id',a.id,'server_now',now(),'next_fire_at',at_time,'timezone',z,'time',a.time,'sleep_time',a.sleep_recommendation,'enabled',a.is_active,'repeat_daily',a.wake_repeat_daily,'tone',a.tone,'mode',a.challenge_type,'difficulty',a.wake_difficulty);
END;
$function$;

CREATE OR REPLACE FUNCTION public.wake_set_mission_options(_rounds smallint, _lang text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE u uuid:=auth.uid();
BEGIN
  IF u IS NULL THEN RAISE EXCEPTION 'not authenticated' USING ERRCODE='42501'; END IF;
  IF _rounds NOT BETWEEN 1 AND 3 OR _lang NOT IN ('en','hi') THEN RAISE EXCEPTION 'invalid settings'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(u::text,74011));
  PERFORM public.wake_expire_stale_alarms(u);
  IF EXISTS(SELECT 1 FROM public.alarm_events WHERE user_id=u AND status='ringing') THEN
    RAISE EXCEPTION 'Solve the ringing alarm before changing settings';
  END IF;
  UPDATE public.alarms SET wake_mission_rounds=_rounds, wake_mission_lang=_lang WHERE user_id=u AND label='AXEN Wake Protocol';
END;
$function$;

UPDATE public.alarm_events
SET status = 'expired'
WHERE status = 'ringing'
  AND NOT is_test
  AND timezone IS NOT NULL
  AND local_date IS NOT NULL
  AND ((local_date + time '07:30:00') AT TIME ZONE timezone) <= clock_timestamp();