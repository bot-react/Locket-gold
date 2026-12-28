var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";

if ($response && $response.body && ua.includes("Locket")) {
  try {
    var obj = JSON.parse($response.body);
    obj.entries = obj.entries || {};

    // 1. Mở khóa các cổng tính năng (Feature Gates)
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

    // 2. Cấu hình quay video 60s & Camera
    var DURATION = 60.0;
    var durationStr = DURATION.toString();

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
      flash_button: true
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
      camera_roll_video_max_duration: DURATION
    });
    obj.entries.camera_roll = JSON.stringify(camRoll);

    // 3. Bật Micro, quay dài 60s & Đăng riêng tư (Only Me)
    Object.assign(obj.entries, {
      profile_badge_visible: "true",
      camera_roll_preview_enabled: "true",
      camera_roll_video_enabled: "true",
      camera_roll_video_upload_enabled: "true",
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
      video_sound_enabled: "true",
      microphone_enabled: "true",
      camera_microphone_enabled: "true",
      send_to_self_only_mode: "always_enabled"
    });

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
