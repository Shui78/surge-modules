/**
 * 今日汇率 - Surge Cron 脚本
 * 基准货币：人民币（CNY）
 * 主数据源：open.er-api.com（每日更新，免费无需 Key）
 * 备用数据源：api.frankfurter.dev（欧洲央行参考汇率）
 *
 * 通知排版与图片一致：
 *   [今日汇率] 基准：🇨🇳 人民币
 *   ⏰ 更新时间：YYYY-MM-DD
 *   📈 汇率情况：
 *   🇺🇸 1美元兑X人民币
 *   🇭🇰 1人民币兑X港币
 *   🇯🇵 1人民币兑X日元
 */

var API_MAIN = 'https://open.er-api.com/v6/latest/CNY';
var API_BACKUP = 'https://api.frankfurter.dev/v1/latest?base=CNY&symbols=USD,HKD,JPY';

function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}

// 由 unix 时间戳（秒）生成 UTC 日期 YYYY-MM-DD
function dateFromUnix(sec) {
  var d = new Date(sec * 1000);
  return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
}

function buildAndNotify(rates, dateStr) {
  // 精确换算：接口以 CNY 为基准
  //   1 美元 = 1 / USD 人民币
  //   1 人民币 = HKD 港币 = JPY 日元
  var usdCny = 1 / rates.USD;
  var cnyHkd = rates.HKD;
  var cnyJpy = rates.JPY;

  var title = '[今日汇率] 基准：🇨🇳 人民币';
  var subtitle = '⏰ 更新时间：' + dateStr;
  var body = '📈 汇率情况：\n'
    + '🇺🇸 1美元兑' + usdCny.toFixed(2) + '人民币\n'
    + '🇭🇰 1人民币兑' + cnyHkd.toFixed(2) + '港币\n'
    + '🇯🇵 1人民币兑' + cnyJpy.toFixed(2) + '日元';

  console.log('汇率获取成功，更新时间：' + dateStr);
  $notification.post(title, subtitle, body);
  $done();
}

function postError(msg) {
  console.log('汇率获取失败：' + msg);
  $notification.post('今日汇率', '❌ 获取失败', msg);
  $done();
}

// ---------- 主数据源 ----------
$httpClient.get({ url: API_MAIN, timeout: 10 }, function (err, resp, data) {
  if (!err && resp && resp.status === 200) {
    try {
      var obj = JSON.parse(data);
      if (obj.result === 'success' && obj.rates && obj.rates.USD && obj.rates.HKD && obj.rates.JPY) {
        var dateStr = obj.time_last_update_unix
          ? dateFromUnix(obj.time_last_update_unix)
          : String(obj.time_last_update_utc || '').slice(5, 16);
        buildAndNotify(obj.rates, dateStr);
        return;
      }
    } catch (e) {
      console.log('主数据源解析异常：' + e);
    }
  }

  // ---------- 备用数据源 ----------
  $httpClient.get({ url: API_BACKUP, timeout: 10 }, function (err2, resp2, data2) {
    if (!err2 && resp2 && resp2.status === 200) {
      try {
        var obj2 = JSON.parse(data2);
        if (obj2.rates && obj2.rates.USD && obj2.rates.HKD && obj2.rates.JPY) {
          buildAndNotify(obj2.rates, obj2.date || '');
          return;
        }
      } catch (e2) {
        console.log('备用数据源解析异常：' + e2);
      }
    }
    postError('主备数据源均不可用，请检查网络后重试。');
  });
});
