(function () {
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
      if (Object.prototype.hasOwnProperty.call(headers, hk) && hk.toLowerCase() === "user-agent") {
        ua = String(headers[hk] || "").toLowerCase();
        break;
      }
    }
    if (ua.indexOf("locket") === -1) {
      $done({});
      return;
    }

    var obj = JSON.parse($response.body);
    if (!obj || !obj.subscriber) {
      $done({});
      return;
    }

    var purchaseDate = "2024-07-28T01:04:17Z";
    var expiresDate = "2099-12-18T01:04:17Z";
    var baseSub = {
      auto_resume_date: null,
      is_sandbox: false,
      ownership_type: "PURCHASED",
      billing_issues_detected_at: null,
      period_type: "normal",
      expires_date: expiresDate,
      grace_period_expires_date: null,
      refunded_at: null,
      unsubscribe_detected_at: null,
      original_purchase_date: purchaseDate,
      purchase_date: purchaseDate,
      store: "app_store"
    };

    obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
    obj.subscriber.entitlements = obj.subscriber.entitlements || {};

    obj.subscriber.subscriptions["locket_1600_1y"] = Object.assign(
      { display_name: "locket_1600_1y" },
      baseSub
    );
    obj.subscriber.subscriptions["com.locket02.premium.yearly"] = Object.assign(
      { display_name: "com.locket02.premium.yearly" },
      baseSub
    );

    obj.subscriber.entitlements["Gold"] = {
      grace_period_expires_date: null,
      purchase_date: purchaseDate,
      product_identifier: "locket_1600_1y",
      expires_date: expiresDate
    };

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
})();
