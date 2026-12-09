if ($response && $response.body) {
  try {
    var obj = JSON.parse($response.body);
    if (!obj.entries) {
      obj.entries = {};
    }

    // 1. Thời lượng quay video 60 giây (cho mọi cấp độ tài khoản)
    obj.entries["max_video_duration_seconds"] = "60";
    obj.entries["gold_max_video_duration_seconds"] = "60";
    obj.entries["free_max_video_duration_seconds"] = "60";
    obj.entries["video_duration_limit"] = "60";
    obj.entries["max_video_length"] = "60";
    obj.entries["video_recording_enabled"] = "true";
    obj.entries["allow_long_videos"] = "true";

    // 2. Bật thu âm Micro khi quay video
    obj.entries["video_audio_enabled"] = "true";
    obj.entries["audio_recording_enabled"] = "true";
    obj.entries["enable_video_audio"] = "true";
    obj.entries["mic_enabled"] = "true";
    obj.entries["record_audio_enabled"] = "true";

    // 3. Bật đăng riêng tư (Only Me / Private Post)
    obj.entries["private_posts_enabled"] = "true";
    obj.entries["only_me_enabled"] = "true";
    obj.entries["enable_only_me"] = "true";
    obj.entries["enable_private_posting"] = "true";
    obj.entries["self_send_enabled"] = "true";

    // 4. Mở khóa các cờ tính năng Gold bổ sung (nếu có)
    obj.entries["gold_features_enabled"] = "true";
    obj.entries["is_gold_rollout_enabled"] = "true";

    obj.state = "UPDATE";
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
