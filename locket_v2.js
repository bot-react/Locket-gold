if ($response && $response.body) {
  try {
    var obj = JSON.parse($response.body);
    if (obj && obj.entries) {
      // Tự động quét toàn bộ key gốc của Locket để bật đúng tên biến
      for (var key in obj.entries) {
        var lower = key.toLowerCase();
        // 1. Mọi biến liên quan đến thời lượng video -> nâng lên 60s
        if (lower.includes("video") && (lower.includes("duration") || lower.includes("length") || lower.includes("seconds") || lower.includes("limit"))) {
          obj.entries[key] = "60";
        }
        // 2. Mọi biến bật/tắt quay video, micro/âm thanh, đăng riêng tư -> true
        if (
          lower.includes("audio") ||
          lower.includes("mic") ||
          lower.includes("private") ||
          lower.includes("only_me") ||
          lower.includes("onlyme") ||
          lower.includes("self_send") ||
          lower.includes("video_recording")
        ) {
          if (obj.entries[key] === "false" || obj.entries[key] === "0") {
            obj.entries[key] = "true";
          }
        }
      }

      // Ép thêm các key phổ biến phòng trường hợp server không trả về sẵn
      obj.entries["max_video_duration_seconds"] = "60";
      obj.entries["gold_max_video_duration_seconds"] = "60";
      obj.entries["free_max_video_duration_seconds"] = "60";
      obj.entries["video_audio_enabled"] = "true";
      obj.entries["audio_recording_enabled"] = "true";
      obj.entries["private_posts_enabled"] = "true";
      obj.entries["only_me_enabled"] = "true";
    }
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
