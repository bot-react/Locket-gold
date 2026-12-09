var obj = JSON.parse($response.body);

if (obj && obj.entries) {
  // 1. Mở khóa thời lượng quay video 60s
  obj.entries["max_video_duration_seconds"] = "60";
  obj.entries["gold_max_video_duration_seconds"] = "60";
  obj.entries["free_max_video_duration_seconds"] = "60";
  obj.entries["video_duration_limit"] = "60";
  obj.entries["video_recording_enabled"] = "true";

  // 2. Mở khóa thu âm Micro khi quay video
  obj.entries["video_audio_enabled"] = "true";
  obj.entries["audio_recording_enabled"] = "true";
  obj.entries["enable_video_audio"] = "true";

  // 3. Mở khóa đăng riêng tư (Only Me / Private Post)
  obj.entries["private_posts_enabled"] = "true";
  obj.entries["only_me_enabled"] = "true";
  obj.entries["enable_only_me"] = "true";
  obj.entries["enable_private_posting"] = "true";
}

$done({ body: JSON.stringify(obj) });
