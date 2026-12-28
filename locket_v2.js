(function () {
  function parsePlainObject(str) {
    if (typeof str !== "string") return null;
    try {
      var val = JSON.parse(str);
      return val && typeof val === "object" && !Array.isArray(val) ? val : null;
    } catch (e) {
      return null;
    }
  }

  function hasKey(obj, k) {
    return Object.prototype.hasOwnProperty.call(obj, k);
  }

  function updateDuration(obj, keys, duration, durationStr) {
    var changed = false;
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (!hasKey(obj, k)) continue;
      if (typeof obj[k] === "number" && obj[k] < duration) {
        obj[k] = duration;
        changed = true;
      } else if (typeof obj[k] === "string" && obj[k].trim() !== "") {
        var num = parseFloat(obj[k]);
        if (!isNaN(num) && num < duration) {
          obj[k] = durationStr;
          changed = true;
        }
      }
    }
    return changed;
  }

  function raiseSizeLimit(obj, keys, targetBytes) {
    var changed = false;
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (!hasKey(obj, k)) continue;
      if (obj[k] === null || (typeof obj[k] === "string" && obj[k].trim() === "")) continue;
      var cur = Number(obj[k]);
      if (isNaN(cur) || cur >= targetBytes) continue;
      if (typeof obj[k] === "number") {
        obj[k] = targetBytes;
        changed = true;
      } else if (typeof obj[k] === "string") {
        obj[k] = String(targetBytes);
        changed = true;
      }
    }
    return changed;
  }

  function enableBoolLike(obj, keys) {
    var changed = false;
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (!hasKey(obj, k)) continue;
      if (obj[k] === false) {
        obj[k] = true;
        changed = true;
      } else if (obj[k] === "false" || obj[k] === "0") {
        obj[k] = "true";
        changed = true;
      }
    }
    return changed;
  }

  try {
    if (typeof $response === "undefined" || !$response.body) {
      $done({});
      return;
    }
    if (typeof $response.status === "number" && $response.status !== 200) {
      $done({});
      return;
    }

    var headers = (typeof $request !== "undefined" && $request.headers) || {};
    var ua = "";
    for (var hk in headers) {
      if (hasKey(headers, hk) && hk.toLowerCase() === "user-agent") {
        ua = String(headers[hk] || "").toLowerCase();
        break;
      }
    }
    var url = (typeof $request !== "undefined" && typeof $request.url === "string"
      ? $request.url
      : "").toLowerCase();

    if (ua.indexOf("locket") === -1 && url.indexOf("locket") === -1) {
      $done({});
      return;
    }

    var obj = parsePlainObject($response.body);
    var entries = obj && obj.entries && typeof obj.entries === "object" && !Array.isArray(obj.entries)
      ? obj.entries
      : null;
    var keys = entries ? Object.keys(entries) : [];
    console.log("STATE=" + (obj ? obj.state : "null") + " KEYS_COUNT=" + keys.length);

    if (!keys.length) {
      $done({});
      return;
    }

    var matched = {};
    for (var m = 0; m < keys.length; m++) {
      var mk = keys[m];
      if (/video|duration|length|camera|size|upload|quality|mbps|mic|audio|gold|gate/i.test(mk)) {
        matched[mk] = entries[mk];
      }
    }
    console.log("MATCHED=" + JSON.stringify(matched));

    var DURATION = 45.0;
    var durationStr = String(DURATION);
    var MAX_BYTES = 104857600;
    var durationKeys = [
      "gold_max_duration",
      "goldMaxDuration",
      "video_max_duration",
      "videoMaxDuration",
      "max_video_duration",
      "max_duration",
      "maxDuration",
      "trim_max_duration",
      "trimMaxDuration",
      "video_trim_max_duration",
      "camera_roll_max_duration",
      "camera_roll_video_max_duration",
      "camera_roll_duration"
    ];
    var sizeKeys = ["max_file_size", "max_upload_bytes", "max_size_bytes"];
    var modified = false;

    var cam = parsePlainObject(entries.camera);
    if (cam) {
      var camChanged = raiseSizeLimit(cam, sizeKeys, MAX_BYTES);
      camChanged = updateDuration(cam, durationKeys, DURATION, durationStr) || camChanged;
      if (camChanged) {
        entries.camera = JSON.stringify(cam);
        modified = true;
      }
    }

    var roll = parsePlainObject(entries.camera_roll);
    if (roll) {
      var rollChanged = raiseSizeLimit(roll, sizeKeys, MAX_BYTES);
      rollChanged = updateDuration(roll, durationKeys, DURATION, durationStr) || rollChanged;
      if (rollChanged) {
        entries.camera_roll = JSON.stringify(roll);
        modified = true;
      }
    }

    var gates = parsePlainObject(entries.feature_gates);
    if (gates) {
      var gateKeys = ["video", "longer_video", "camera_roll", "profile_badge"];
      var gatesChanged = false;
      for (var g = 0; g < gateKeys.length; g++) {
        var gk = gateKeys[g];
        if (!hasKey(gates, gk)) continue;
        if (typeof gates[gk] === "boolean" && gates[gk] !== true) {
          gates[gk] = true;
          gatesChanged = true;
        } else if (typeof gates[gk] === "string" && gates[gk] !== "enabled") {
          gates[gk] = "enabled";
          gatesChanged = true;
        }
      }
      if (gatesChanged) {
        entries.feature_gates = JSON.stringify(gates);
        modified = true;
      }
    }

    var topDurChanged = updateDuration(entries, durationKeys, DURATION, durationStr);
    var topSizeChanged = raiseSizeLimit(entries, sizeKeys, MAX_BYTES);
    var topBoolChanged = enableBoolLike(entries, [
      "camera_roll_preview_enabled",
      "camera_roll_video_enabled",
      "camera_roll_video_upload_enabled",
      "internal_camera_roll_video_upload_enabled",
      "longer_camera_roll_videos_enabled",
      "video_sound_enabled",
      "microphone_enabled",
      "camera_microphone_enabled"
    ]);
    if (topDurChanged || topSizeChanged || topBoolChanged) {
      modified = true;
    }

    if (modified) {
      console.log("MODIFIED=true");
      $done({ body: JSON.stringify(obj) });
    } else {
      console.log("MODIFIED=false");
      $done({});
    }
  } catch (e) {
    console.log("ERR=" + e.message);
    $done({});
  }
})();
