var headers = (typeof $request !== "undefined" && $request.headers) || {};
var ua = headers["User-Agent"] || headers["user-agent"] || "";
var url = (typeof $request !== "undefined" && $request.url) || "";
var isLocket = ua.toLowerCase().includes("locket") || url.toLowerCase().includes("locket");

if (typeof $response !== "undefined" && $response.body && isLocket) {
  try {
    var obj = JSON.parse($response.body);
    var hasEntries = obj.entries && Object.keys(obj.entries).length > 0;
    if (obj.state === "NO_CHANGE" && !hasEntries) {
      $done({});
    } else {
      obj.entries = obj.entries || {};
      var DURATION = 45.0;
      var durationStr = DURATION.toString();

      var gates = {};
      try { gates = JSON.parse(obj.entries.feature_gates || "{}"); } catch (e) {}
      Object.assign(gates, {
        app_icon_picker: "enabled",
        camera_roll: "enabled",
        camera_theme: "enabled",
        locket_views: "enabled",
        long_captions: "enabled",
        longer_video: "enabled",
        unlimited_friends: "enabled",
        profile_badge: "enabled",
        remove_ads: "enabled",
        video: "enabled",
        custom_widget_frames: "enabled",
        streak_recovery: "enabled"
      });
      obj.entries.feature_gates = JSON.stringify(gates);

      var cam = {};
      try { cam = JSON.parse(obj.entries.camera || "{}"); } catch (e) {}
      Object.assign(cam, {
        gold_max_duration: DURATION,
        goldMaxDuration: DURATION,
        max_duration: DURATION,
        maxDuration: DURATION,
        ultra_wide: true,
        ultraWide: true,
        volume_button: true,
        volumeButton: true,
        flash_button: true,
        telephoto: true,
        srgb: true,
        lanczos: true,
        quality_mbps: 0.6,
        qualityMbps: 0.6
      });
      obj.entries.camera = JSON.stringify(cam);

      var camRoll = {};
      try { camRoll = JSON.parse(obj.entries.camera_roll || "{}"); } catch (e) {}
      Object.assign(camRoll, {
        gold_max_duration: DURATION,
        goldMaxDuration: DURATION,
        video_max_duration: DURATION,
        videoMaxDuration: DURATION,
        max_duration: DURATION,
        maxDuration: DURATION,
        trim_max_duration: DURATION,
        trimMaxDuration: DURATION,
        camera_roll_max_duration: DURATION,
        camera_roll_video_max_duration: DURATION,
        max_file_size: 104857600,
        max_upload_bytes: 104857600,
        max_size_bytes: 104857600,
        quality_mbps: 0.6,
        qualityMbps: 0.6,
        flash_button: true
      });
      obj.entries.camera_roll = JSON.stringify(camRoll);

      Object.assign(obj.entries, {
        profile_badge_visible: "true",
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        camera_roll_video_max_duration: durationStr,
        camera_roll_max_duration: durationStr,
        camera_roll_duration: durationStr,
        max_video_duration: durationStr,
        video_max_duration: durationStr,
        video_trim_max_duration: durationStr,
        trim_max_duration: durationStr,
        gold_max_duration: durationStr,
        goldMaxDuration: durationStr,
        max_file_size: "104857600",
        max_upload_bytes: "104857600",
        video_quality_mbps: "0.6",
        video_sound_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        audio_session_deactivation_enabled: "true",
        zoom_enabled: "true"
      });

      $done({ body: JSON.stringify(obj) });
    }
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
