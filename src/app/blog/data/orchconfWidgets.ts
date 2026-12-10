// Widgets for the orchconf post, placed with ::widget:<id>:: markers.
// Colours and fonts come from the site's variables (home.module.css, blog.module.css),
// with fallbacks so a widget still reads correctly outside the page.
// Canvas and SVG scripts read the same --oc-* values with getComputedStyle.

const BASE_CSS = `
<style>
.ocw{
  --oc-ink:var(--ink,#c21e5a);--oc-text:var(--text,#2b1220);--oc-soft:var(--text-soft,#6b3a50);
  --oc-paper:var(--paper,#fffafc);--oc-blush:var(--blush,#fbe3ec);--oc-petal:var(--petal,#f7c3d6);
  --oc-rose:var(--rose,#f49ac0);--oc-dim:var(--rose-dim,#d9a3b8);--oc-rule:rgba(194,30,90,.25);
  --oc-serif:var(--serif,Georgia,serif);--oc-mono:var(--font-fira-code),ui-monospace,monospace;
  font-family:var(--sans,system-ui,sans-serif);font-weight:400;color:var(--oc-text);font-size:15px;line-height:1.55;padding:8px 0;
}
.ocw *{box-sizing:border-box;}
.ocw-btn{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--oc-ink);background:transparent;border:1px solid var(--oc-ink);border-radius:999px;padding:7px 16px 6px;cursor:pointer;transition:background-color .25s ease,color .25s ease;}
.ocw-btn:hover,.ocw-btn.on{background:var(--oc-ink);color:var(--oc-paper);}
.ocw-mono{font-family:var(--oc-mono);}
.ocw-prose{font-size:16px;line-height:1.7;color:var(--oc-text);}
.ocw-lead{font-size:15px;color:var(--oc-soft);margin:0 0 14px;}
.ocw-label{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--oc-ink);}
.ocw-cap{font-size:14px;color:var(--oc-soft);text-align:center;margin-top:12px;}
.ocw-table{border-collapse:collapse;width:100%;font-size:14px;}
.ocw-table th{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--oc-ink);text-align:left;padding:6px 12px 6px 0;border-bottom:1px solid var(--oc-ink);}
.ocw-table td{font-family:var(--oc-mono);font-size:13px;text-align:left;padding:6px 12px 6px 0;border-bottom:1px solid var(--oc-rule);}
.ocw-table td.lbl{font-family:inherit;font-size:14px;color:var(--oc-text);}
</style>`;

export const orchconfWidgets: Record<string, string> = {

  // Sorting game, after the "does this need an agent" checklist
  'agent-sorter': `
${BASE_CSS}
<style>
.ocs-status{display:flex;justify-content:space-between;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--oc-soft);margin:12px 0 10px;}
.ocs-card{border:1px solid var(--oc-ink);padding:24px 26px;min-height:250px;background:var(--oc-paper);}
.ocs-topic{font-size:12.5px;color:var(--oc-soft);margin-bottom:8px;}
.ocs-ev{font-family:var(--oc-serif);font-size:24px;line-height:1.3;color:var(--oc-text);margin-bottom:10px;}
.ocs-detail{font-size:15px;color:var(--oc-soft);margin-bottom:20px;}
.ocs-actions{display:flex;flex-wrap:wrap;gap:10px;}
.ocs-result{font-family:var(--oc-serif);font-size:20px;line-height:1.35;margin-bottom:12px;}
.ocs-result.ok{color:var(--oc-ink);}
.ocs-result.bad{color:var(--oc-text);font-style:italic;}
.ocs-checks{max-width:360px;margin:12px 0 8px;}
.ocs-checks td.yes{color:var(--oc-ink);font-weight:600;}
.ocs-checks td.no{color:var(--oc-soft);}
.ocs-why{margin:12px 0 18px;}
.ocs-total{font-family:var(--oc-serif);font-size:34px;line-height:1.1;color:var(--oc-ink);margin-bottom:12px;}
.ocs-bins{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:20px;}
.ocs-bin-h{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--oc-ink);border-bottom:1px solid var(--oc-ink);padding-bottom:6px;margin-bottom:8px;}
.ocs-bin ul{list-style:none;margin:0;padding:0;font-size:14px;color:var(--oc-text);}
.ocs-bin li{padding:3px 0;}
.ocs-bin li.bad{color:var(--oc-ink);}
.ocs-bin li.bad::before{content:"\\2715\\00a0";}
@media (max-width:600px){.ocs-bins{grid-template-columns:1fr;}}
</style>
<div class="ocw ocs">
  <p class="ocw-lead">Sort each event: should a plain consumer handle it, or an agent?</p>
  <div class="ocs-status"><span class="ocs-pos"></span><span class="ocs-score"></span></div>
  <div class="ocs-card"></div>
  <div class="ocs-bins">
    <div class="ocs-bin" data-bin="consumer"><div class="ocs-bin-h">Plain consumer (<span class="ocs-n">0</span>)</div><ul></ul></div>
    <div class="ocs-bin" data-bin="agent"><div class="ocs-bin-h">Agent (<span class="ocs-n">0</span>)</div><ul></ul></div>
  </div>
</div>
<script>
(function(){
  var root = (document.currentScript && document.currentScript.parentNode) || document;
  var w = root.querySelector('.ocs'); if (!w) return;

  var CRIT = ['Needs judgment', 'Spans several systems', 'Sometimes needs a person', 'Manageable volume', 'The response can wait'];
  var CARDS = [
    { topic: 'shipments.delayed', ev: 'Shipment delayed by 4 days', short: 'Shipment delayed',
      detail: 'Gold-tier customer, second delay this month. The order is a gift that needs to arrive by Friday.',
      a: 'agent', c: [1,1,1,1,1],
      why: 'The right response depends on who the customer is and what went wrong, and it could be an apology, a discount, a reroute or a call. It also touches order data, email and Slack.' },
    { topic: 'orders.confirmed', ev: 'Order #48213 confirmed', short: 'Order confirmed',
      detail: 'The customer needs a receipt email. Thousands of these come in every hour at peak.',
      a: 'consumer', c: [0,0,0,0,1],
      why: 'The receipt is the same every time, it only touches one system, nobody needs to look at it, and the volume is high. This is the counterexample from the post.' },
    { topic: 'support.tickets', ev: '"Third time asking. The invoice is still wrong and our audit is Friday."', short: 'Billing complaint',
      detail: 'New support ticket from an enterprise account.',
      a: 'agent', c: [1,1,1,1,1],
      why: 'The ticket is free text with a deadline and some billing history behind it. The agent can read the context, fix what it can and escalate the rest to a person.' },
    { topic: 'web.pageviews', ev: 'Page view: /products/standing-desk', short: 'Page view',
      detail: 'About 3,000 of these come in every second.',
      a: 'consumer', c: [0,0,0,0,1],
      why: "There's nothing to decide here, only volume. A sink connector or a Flink aggregation handles this, and running an agent on it would be expensive for no benefit." },
    { topic: 'payments.authorizations', ev: 'Card authorization: approve or decline', short: 'Card authorization',
      detail: 'The checkout page is waiting for an answer, which it needs in under 100 ms.',
      a: 'consumer', c: [0,0,0,0,0],
      why: 'The time budget is milliseconds. A Flink job or a fraud model can score this inline, but an agent that takes a few seconds to reason would time out the checkout.' },
    { topic: 'carts.high_value_idle', ev: 'B2B cart worth $48,000 idle for 2 hours', short: '$48k idle cart',
      detail: 'Flink already filtered this topic, so only carts over $25,000 that sit idle show up here.',
      a: 'agent', c: [1,1,1,1,1],
      why: 'Because Flink did the filtering, the volume is low. Deciding whether this is a real buying signal and what the rep should say takes judgment across the CRM and account history, and the rep makes the final call.' },
    { topic: 'ledger.invoices_posted', ev: 'Invoice posted: write the journal entry', short: 'Journal entry',
      detail: 'Finance and the auditors need it to follow the same rules every time.',
      a: 'consumer', c: [0,0,0,1,1],
      why: 'Accounting needs identical output every time, so deterministic code with rules you can audit is the better fit.' },
    { topic: 'suppliers.delivery_missed', ev: 'Supplier missed a delivery', short: 'Supplier missed delivery',
      detail: 'The missing part is in 37 open orders across 3 regions.',
      a: 'agent', c: [1,1,1,1,1],
      why: 'Someone has to decide which orders get priority, which customers to warn and whether to source the part elsewhere. That spans several systems, and someone in operations will want to approve the plan.' }
  ];

  var card = w.querySelector('.ocs-card');
  var posEl = w.querySelector('.ocs-pos');
  var scoreEl = w.querySelector('.ocs-score');
  var idx = 0, score = 0, answered = 0;

  function label(a){ return a === 'agent' ? 'an agent' : 'a plain consumer'; }

  function status(){
    posEl.textContent = idx < CARDS.length ? 'Event ' + (idx + 1) + ' of ' + CARDS.length : 'Finished';
    scoreEl.textContent = answered ? score + ' of ' + answered + ' correct' : '';
  }

  function showCard(){
    status();
    var c = CARDS[idx];
    card.innerHTML =
      '<div class="ocs-topic ocw-mono">' + c.topic + '</div>' +
      '<div class="ocs-ev">' + c.ev + '</div>' +
      '<div class="ocs-detail">' + c.detail + '</div>' +
      '<div class="ocs-actions">' +
        '<button class="ocw-btn ocs-pick" data-pick="consumer">Plain consumer</button>' +
        '<button class="ocw-btn ocs-pick" data-pick="agent">Agent</button>' +
      '</div>';
    card.querySelectorAll('.ocs-pick').forEach(function(b){
      b.addEventListener('click', function(){ pick(b.getAttribute('data-pick')); });
    });
  }

  function addToBin(c, ok, choice){
    var bin = w.querySelector('.ocs-bin[data-bin="' + c.a + '"]');
    var li = document.createElement('li');
    li.textContent = c.short + (ok ? '' : ' (you picked ' + (choice === 'agent' ? 'agent' : 'plain consumer') + ')');
    if (!ok) li.className = 'bad';
    bin.querySelector('ul').appendChild(li);
    var n = bin.querySelector('.ocs-n');
    n.textContent = String(+n.textContent + 1);
  }

  function pick(choice){
    var c = CARDS[idx], ok = choice === c.a;
    answered++; if (ok) score++;
    addToBin(c, ok, choice);
    status();
    var passes = c.c.reduce(function(s, v){ return s + v; }, 0);
    var rows = CRIT.map(function(name, k){
      return '<tr><td class="lbl">' + name + '</td><td class="' + (c.c[k] ? 'yes' : 'no') + '">' + (c.c[k] ? 'yes' : 'no') + '</td></tr>';
    }).join('');
    var result = ok ? 'Correct: this one belongs with ' + label(c.a) + '.'
      : 'This one belongs with ' + label(c.a) + ', not ' + label(choice) + '.';
    card.innerHTML =
      '<div class="ocs-result ' + (ok ? 'ok' : 'bad') + '">' + result + '</div>' +
      '<div class="ocs-topic ocw-mono">' + c.topic + '</div>' +
      '<div class="ocs-ev">' + c.ev + '</div>' +
      '<table class="ocw-table ocs-checks"><tbody>' + rows + '</tbody></table>' +
      '<div class="ocw-label">Passes ' + passes + ' of 5 checks</div>' +
      '<p class="ocw-prose ocs-why">' + c.why + '</p>' +
      '<button class="ocw-btn ocs-next">' + (idx === CARDS.length - 1 ? 'See results' : 'Next event') + '</button>';
    card.querySelector('.ocs-next').addEventListener('click', function(){
      idx++;
      if (idx < CARDS.length) showCard(); else finish();
    });
  }

  function finish(){
    status();
    var msg = score === CARDS.length ? 'You got all eight.'
      : score >= 6 ? 'The ones you missed are marked with a cross below.'
      : "The agent events are the ones that need judgment, which isn't always the same as the ones that feel important. The ones you missed are marked with a cross below.";
    card.innerHTML =
      '<div class="ocs-total">' + score + ' of ' + CARDS.length + ' correct</div>' +
      '<p class="ocw-prose">' + msg + '</p>' +
      '<p class="ocw-prose ocs-why">A quick check for your own events: if an event usually ends up in someone&#39;s inbox for them to figure out, it&#39;s probably a candidate for an agent.</p>' +
      '<button class="ocw-btn ocs-again">Start over</button>';
    card.querySelector('.ocs-again').addEventListener('click', reset);
  }

  function reset(){
    idx = 0; score = 0; answered = 0;
    w.querySelectorAll('.ocs-bin ul').forEach(function(u){ u.innerHTML = ''; });
    w.querySelectorAll('.ocs-n').forEach(function(n){ n.textContent = '0'; });
    showCard();
  }

  showCard();
})();
</script>`,


  // Same event, four consumers, after the four differences
  'consumer-faceoff': `
${BASE_CSS}
<style>
.ocf-events{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px;}
.ocf-bar{display:flex;gap:10px;align-items:stretch;margin-bottom:16px;}
.ocf-payload{flex:1;min-width:0;font-size:12.5px;color:var(--oc-text);background:var(--oc-blush);border:1px solid var(--oc-rule);padding:8px 12px;overflow-x:auto;white-space:nowrap;}
.ocf-t{color:var(--oc-ink);margin-right:12px;}
.ocf-row{display:grid;grid-template-columns:170px 1fr;gap:16px;padding:14px 0;border-top:1px solid var(--oc-rule);}
.ocf-row:first-child{border-top-color:var(--oc-ink);}
.ocf-row:last-child{border-bottom:1px solid var(--oc-ink);}
.ocf-n{font-family:var(--oc-serif);font-size:18px;line-height:1.25;color:var(--oc-text);}
.ocf-row.agent .ocf-n{color:var(--oc-ink);font-style:italic;}
.ocf-s{font-size:13px;color:var(--oc-soft);margin-top:2px;}
.ocf-ms{font-size:12px;color:var(--oc-ink);margin-top:6px;}
.ocf-out{font-size:12.5px;line-height:1.65;color:var(--oc-text);}
.ocf-out .ok{font-weight:600;}
.ocf-out .ok::before{content:"\\2713\\00a0";color:var(--oc-ink);}
.ocf-out .warn{color:var(--oc-soft);font-style:italic;}
.ocf-out .err{color:var(--oc-ink);font-weight:600;}
.ocf-out .err::before{content:"\\2715\\00a0";}
.ocf-out .idle{color:var(--oc-soft);}
.ocf-verdict{margin-top:16px;min-height:3.4em;}
@media (max-width:600px){.ocf-row{grid-template-columns:1fr;gap:6px;}}
</style>
<div class="ocw ocf">
  <p class="ocw-lead">Publish an event to the topic and compare what each consumer does with it.</p>
  <div class="ocf-events"></div>
  <div class="ocf-bar">
    <div class="ocf-payload ocw-mono"></div>
    <button class="ocw-btn ocf-go">Publish</button>
  </div>
  <div class="ocf-rows"></div>
  <p class="ocw-prose ocf-verdict"></p>
  <p class="ocw-cap">Timings are illustrative, and the agent's steps are sped up.</p>
</div>
<script>
(function(){
  var root = (document.currentScript && document.currentScript.parentNode) || document;
  var w = root.querySelector('.ocf'); if (!w) return;

  var LANES = [
    { name: 'Custom service', sub: 'Code written for known cases' },
    { name: 'Sink connector', sub: 'Copies the event to a database' },
    { name: 'Flink job', sub: 'Filters and aggregates' },
    { name: 'Orchestrate agent', sub: 'Reads context, decides, acts', agent: true }
  ];

  var EVENTS = [
    { label: 'Shipment delayed', topic: 'shipments.delayed',
      payload: '{ "order": 8812, "reason": "WEATHER", "delay_days": 4 }',
      lanes: [
        { ms: 4, lines: [['matched reason WEATHER'], ['sent template delay_email_v3'], ['done', 'ok']] },
        { ms: 11, lines: [['INSERT INTO shipment_events'], ['1 row written', 'ok']] },
        { ms: 26, lines: [['window: last 5 min, region EU'], ['delays_by_reason[WEATHER] = 14'], ['aggregate updated', 'ok']] },
        { ms: 6200, lines: [['get_order(8812): Gold tier, gift, due Friday'], ['get_history(): second delay this month'], ['plan: apology, 15% code, expedited shipping'], ['drafted email to customer'], ['asked #vip-support in Slack to approve'], ['approved, email sent, result published', 'ok']] }
      ],
      verdict: "All four consumers did their job, but only the agent noticed that this is a Gold customer's second delay on a gift that has to arrive by Friday." },
    { label: 'Held at customs', topic: 'shipments.delayed',
      payload: '{ "order": 9031, "reason": "CUSTOMS_HOLD", "delay_days": null }',
      lanes: [
        { ms: 3, lines: [['no case for reason CUSTOMS_HOLD', 'err'], ['fell through to default handler', 'warn'], ['logged, no action taken', 'err']] },
        { ms: 10, lines: [['INSERT INTO shipment_events'], ['1 row written', 'ok']] },
        { ms: 24, lines: [['delays_by_reason[CUSTOMS_HOLD] = 1'], ['aggregate updated, nobody is watching it', 'ok']] },
        { ms: 7400, lines: [['get_order(9031): ships to Canada, commercial goods'], ['checked customs docs: commercial invoice missing'], ['emailed customer an upload link for the invoice'], ['opened ticket for logistics to file paperwork'], ['posted a heads-up in #logistics'], ['result published to agent.decisions', 'ok']] }
      ],
      verdict: "Nobody wrote a handler for CUSTOMS_HOLD, so the service logged it and moved on. The agent worked out what to do from the order's context, without a new deploy." },
    { label: 'Order confirmed', topic: 'orders.confirmed',
      payload: '{ "order": 48213, "total": 129.00 }',
      lanes: [
        { ms: 5, lines: [['rendered receipt template'], ['sent receipt'], ['done', 'ok']] },
        { ms: 9, lines: [['INSERT INTO orders'], ['1 row written', 'ok']] },
        { ms: 21, lines: [['revenue_per_minute += 129.00'], ['aggregate updated', 'ok']] },
        { ms: 5800, lines: [['get_order(48213)'], ['reasoning about what to do'], ['plan: send a receipt'], ['sent receipt'], ['done', 'ok']] }
      ],
      verdict: "The service and the agent sent the same receipt, but the agent took about 1,000 times longer and costs much more per event. This event doesn't need an agent." }
  ];

  var evWrap = w.querySelector('.ocf-events');
  var rowsEl = w.querySelector('.ocf-rows');
  var pay = w.querySelector('.ocf-payload');
  var verdict = w.querySelector('.ocf-verdict');
  var sel = 0, run = 0;

  evWrap.innerHTML = EVENTS.map(function(e, i){
    return '<button class="ocw-btn ocf-ev' + (i === 0 ? ' on' : '') + '" data-i="' + i + '">' + e.label + '</button>';
  }).join('');

  rowsEl.innerHTML = LANES.map(function(l, i){
    var most = Math.max.apply(null, EVENTS.map(function(e){ return e.lanes[i].lines.length; }));
    return '<div class="ocf-row' + (l.agent ? ' agent' : '') + '">' +
      '<div><div class="ocf-n">' + l.name + '</div><div class="ocf-s">' + l.sub + '</div><div class="ocf-ms ocw-mono">-</div></div>' +
      '<div class="ocf-out ocw-mono" style="min-height:' + (most * 21) + 'px"><span class="idle">no events yet</span></div>' +
    '</div>';
  }).join('');

  function showPayload(){
    var e = EVENTS[sel];
    pay.innerHTML = '<span class="ocf-t">' + e.topic + '</span>' + e.payload;
  }
  function fmt(ms){ return ms < 1000 ? Math.round(ms) + ' ms' : (ms / 1000).toFixed(1) + ' s'; }
  function later(fn, t, id){ setTimeout(function(){ if (id === run && w.isConnected) fn(); }, t); }

  function publish(){
    var id = ++run, e = EVENTS[sel], agentEnd = 0;
    verdict.textContent = '';

    rowsEl.querySelectorAll('.ocf-row').forEach(function(row, i){
      var lane = e.lanes[i], isAgent = !!LANES[i].agent;
      var out = row.querySelector('.ocf-out'), msEl = row.querySelector('.ocf-ms');
      var first = isAgent ? 500 : 150, step = isAgent ? 650 : 100;
      out.innerHTML = isAgent ? '<div class="idle">running...</div>' : '';
      msEl.textContent = '-';

      lane.lines.forEach(function(line, k){
        later(function(){
          var idle = out.querySelector('.idle');
          var d = document.createElement('div');
          if (line[1]) d.className = line[1];
          d.textContent = line[0];
          if (idle) out.insertBefore(d, idle); else out.appendChild(d);
          if (isAgent) msEl.textContent = fmt(lane.ms * (k + 1) / lane.lines.length);
        }, first + k * step, id);
      });

      var end = first + (lane.lines.length - 1) * step + 100;
      if (isAgent) agentEnd = end;
      later(function(){
        var idle = out.querySelector('.idle'); if (idle) idle.remove();
        msEl.textContent = fmt(lane.ms);
      }, end, id);
    });

    later(function(){ verdict.textContent = e.verdict; }, agentEnd + 200, id);
  }

  evWrap.querySelectorAll('.ocf-ev').forEach(function(b){
    b.addEventListener('click', function(){
      sel = +b.getAttribute('data-i');
      evWrap.querySelectorAll('.ocf-ev').forEach(function(x){ x.classList.toggle('on', x === b); });
      showPayload();
      publish();
    });
  });
  w.querySelector('.ocf-go').addEventListener('click', publish);
  showPayload();
})();
</script>`,


  // Webhook vs. topic simulator, in the "I Was Skeptical" section
  'webhook-vs-stream': `
${BASE_CSS}
<style>
.ocv-controls{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;margin-bottom:16px;}
.ocv-group{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;}
.ocv-group .ocw-label{margin-right:4px;}
.ocv-rate input{width:90px;accent-color:var(--oc-ink);}
.ocv-rate-v{color:var(--oc-ink);}
.ocv-canvas{width:100%;height:260px;display:block;border:1px solid var(--oc-ink);background:var(--oc-paper);}
.ocv-table{margin-top:16px;max-width:440px;}
.ocv-msg{margin-top:16px;min-height:3.4em;}
</style>
<div class="ocw ocv">
  <div class="ocv-controls">
    <span class="ocv-group ocv-seg"><span class="ocw-label">Agent</span><button class="ocw-btn on" data-state="healthy">Healthy</button><button class="ocw-btn" data-state="slow">Slow</button><button class="ocw-btn" data-state="down">Down</button></span>
    <label class="ocv-group ocv-rate"><span class="ocw-label">Events per second</span><input type="range" min="1" max="8" value="3"><span class="ocw-mono ocv-rate-v">3</span></label>
    <span class="ocv-group"><button class="ocw-btn ocv-reset">Reset</button></span>
  </div>
  <canvas class="ocv-canvas" aria-label="Animation comparing a webhook and a Kafka topic delivering events to an agent"></canvas>
  <table class="ocw-table ocv-table">
    <thead><tr><th></th><th>Handled</th><th>Lost</th><th>Waiting</th></tr></thead>
    <tbody>
      <tr><td class="lbl">Webhook</td><td data-s="a-done">0</td><td data-s="a-lost">0</td><td data-s="a-wait">0</td></tr>
      <tr><td class="lbl">Kafka topic</td><td data-s="b-done">0</td><td>0</td><td data-s="b-lag">0</td></tr>
    </tbody>
  </table>
  <p class="ocw-prose ocv-msg"></p>
  <p class="ocw-cap">Simplified: a real webhook sender may retry a few times, but without a durable log, anything past the retries is lost. The topic lane shows a typical Kafka consumer that commits its offset only after it finishes an event.</p>
</div>
<script>
(function(){
  var root = (document.currentScript && document.currentScript.parentNode) || document;
  var w = root.querySelector('.ocv'); if (!w) return;
  var cv = w.querySelector('canvas'), ctx = cv.getContext('2d');
  var msgEl = w.querySelector('.ocv-msg');
  var S = {}; w.querySelectorAll('[data-s]').forEach(function(el){ S[el.getAttribute('data-s')] = el; });
  var CS = getComputedStyle(w);
  function tok(name, fallback){ return CS.getPropertyValue(name).trim() || fallback; }
  var C = {
    ink: tok('--oc-ink', '#c21e5a'), text: tok('--oc-text', '#2b1220'), soft: tok('--oc-soft', '#6b3a50'),
    paper: tok('--oc-paper', '#fffafc'), blush: tok('--oc-blush', '#fbe3ec'), petal: tok('--oc-petal', '#f7c3d6'),
    rose: tok('--oc-rose', '#f49ac0'), rule: tok('--oc-rule', 'rgba(194,30,90,.25)')
  };
  var SANS = CS.fontFamily;
  var SERIF = tok('--oc-serif', 'Georgia, serif');
  var MONO = getComputedStyle(w.querySelector('.ocw-mono')).fontFamily;

  var H = 260, W = 600, LA = 72, LB = 190, STEP = 13;
  var PROC = { healthy: 0.25, slow: 3.2 }, SLOTS = 3, TIMEOUT = 2, TRAVEL = 0.8;
  var STATE_COLOR = { healthy: C.text, slow: C.soft, down: C.ink };
  var state = 'healthy', rate = 3, spawnAcc, clock = 0;
  var A, B;

  function init(){
    A = { fly: [], wait: [], slots: [], fall: [], handled: 0, lost: 0 };
    B = { toTopic: [], log: [], read: 0, fly: [], ready: [], slots: [], handled: 0 };
    spawnAcc = 0.7;
  }
  init();

  function geo(){
    var pw = W < 480 ? 64 : 80, aw = W < 480 ? 72 : 88;
    var px1 = 14 + pw, ax0 = W - 14 - aw;
    return { pw: pw, aw: aw, px1: px1, ax0: ax0, s0: px1 + 22, s1: ax0 - 24 };
  }
  function win(g){ var M = Math.max(1, Math.floor((g.s1 - g.s0) / STEP)); return { M: M, start: Math.max(0, B.log.length - M) }; }
  function cellX(g, i){ return g.s0 + Math.max(0, i - win(g).start) * STEP + 5; }
  function waitX(g, i){ return g.ax0 - 12 - i * 12; }

  function spawn(){ A.fly.push({ t: 0 }); B.toTopic.push({ t: 0 }); }
  function loseA(x, y){ A.lost++; A.fall.push({ x: x, y: y, vy: -60, life: 1.2 }); }

  function update(dt){
    clock += dt;
    spawnAcc += dt * rate;
    while (spawnAcc >= 1) { spawnAcc -= 1; spawn(); }
    var g = geo(), i;

    // Webhook: nothing is stored, so anything the agent can't take is lost.
    for (i = 0; i < A.fly.length; i++) {
      A.fly[i].t += dt / TRAVEL;
      if (A.fly[i].t >= 1) {
        A.fly.splice(i--, 1);
        if (state === 'down') loseA(g.ax0, LA); else A.wait.push({ w: 0 });
      }
    }
    if (state === 'down') {
      A.slots.forEach(function(){ loseA(g.ax0 + g.aw / 2, LA); }); A.slots = [];
      A.wait.forEach(function(q, k){ loseA(waitX(g, k), LA); }); A.wait = [];
    }
    for (i = 0; i < A.wait.length; i++) {
      A.wait[i].w += dt;
      if (A.wait[i].w >= TIMEOUT) { A.wait.splice(i, 1); loseA(waitX(g, i), LA); i--; }
    }
    while (state !== 'down' && A.wait.length && A.slots.length < SLOTS) { A.wait.shift(); A.slots.push({ p: 0 }); }
    for (i = 0; i < A.slots.length; i++) {
      A.slots[i].p += dt / PROC[state];
      if (A.slots[i].p >= 1) { A.slots.splice(i--, 1); A.handled++; }
    }

    // Topic: events are stored, and unfinished work is re-read after a crash.
    for (i = 0; i < B.toTopic.length; i++) {
      B.toTopic[i].t += dt / 0.6;
      if (B.toTopic[i].t >= 1) { B.toTopic.splice(i--, 1); B.log.push('pending'); }
    }
    if (state === 'down') {
      B.fly.concat(B.ready, B.slots).forEach(function(x){ B.log[x.idx] = 'pending'; if (x.idx < B.read) B.read = x.idx; });
      B.fly = []; B.ready = []; B.slots = [];
    } else {
      while (B.fly.length + B.ready.length + B.slots.length < SLOTS * 4) {
        while (B.read < B.log.length && B.log[B.read] !== 'pending') B.read++;
        if (B.read >= B.log.length) break;
        B.log[B.read] = 'busy';
        B.fly.push({ idx: B.read, t: 0, x0: cellX(g, B.read) });
        B.read++;
      }
    }
    for (i = 0; i < B.fly.length; i++) {
      B.fly[i].t += dt / 0.35;
      if (B.fly[i].t >= 1) { B.ready.push({ idx: B.fly[i].idx }); B.fly.splice(i--, 1); }
    }
    while (state !== 'down' && B.ready.length && B.slots.length < SLOTS) B.slots.push({ idx: B.ready.shift().idx, p: 0 });
    for (i = 0; i < B.slots.length; i++) {
      B.slots[i].p += dt / PROC[state];
      if (B.slots[i].p >= 1) { B.log[B.slots[i].idx] = 'done'; B.handled++; B.slots.splice(i--, 1); }
    }

    A.fall.forEach(function(f){ f.vy += 260 * dt; f.y += f.vy * dt; f.life -= dt; });
    A.fall = A.fall.filter(function(f){ return f.life > 0 && f.y < H; });
  }

  function text(t, x, y, font, color, align){
    ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(t, x, y);
  }
  function hline(x0, x1, y, color){ ctx.strokeStyle = color || C.rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y + 0.5); ctx.lineTo(x1, y + 0.5); ctx.stroke(); }
  function box(x, y, bw, bh, stroke, dashed){
    ctx.fillStyle = C.paper; ctx.fillRect(x, y, bw, bh);
    ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.setLineDash(dashed ? [4, 3] : []);
    ctx.strokeRect(x + 0.5, y + 0.5, bw - 1, bh - 1); ctx.setLineDash([]);
  }
  function dot(x, y, color, alpha){
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  }
  function producer(g, y){
    box(14, y - 22, g.pw, 44, C.ink);
    text('producer', 14 + g.pw / 2, y, '13px ' + SANS, C.text, 'center');
  }
  function agent(g, y, slots){
    box(g.ax0, y - 26, g.aw, 52, C.ink, state === 'down');
    text('agent', g.ax0 + g.aw / 2, y - 11, '13px ' + SANS, C.text, 'center');
    text(state, g.ax0 + g.aw / 2, y + 4, '11px ' + MONO, STATE_COLOR[state], 'center');
    var bw = (g.aw - 20 - 3 * (SLOTS - 1)) / SLOTS;
    for (var k = 0; k < SLOTS; k++) {
      var bx = g.ax0 + 10 + k * (bw + 3);
      ctx.fillStyle = C.blush; ctx.fillRect(bx, y + 14, bw, 4);
      if (slots[k]) { ctx.fillStyle = C.ink; ctx.fillRect(bx, y + 14, bw * Math.min(1, slots[k].p), 4); }
    }
  }

  function draw(){
    var g = geo();
    ctx.clearRect(0, 0, W, H);

    text('Webhook: the producer calls the agent directly', 14, LA - 42, 'italic 15px ' + SERIF, C.text);
    hline(g.px1, g.ax0, LA);
    producer(g, LA);
    A.fly.forEach(function(f){ dot(g.px1 + (g.ax0 - g.px1) * f.t, LA, C.text); });
    A.wait.forEach(function(q, i){
      var x = waitX(g, i); if (x < g.px1 + 8) return;
      dot(x, LA, C.text);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath();
      ctx.arc(x, LA, 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - q.w / TIMEOUT)); ctx.stroke();
    });
    agent(g, LA, A.slots);
    A.fall.forEach(function(f){ dot(f.x, f.y, C.ink, Math.max(0, Math.min(1, f.life))); });

    hline(14, W - 14, (LA + LB) / 2 - 4, C.blush);

    text('Kafka topic: the agent consumes at its own pace', 14, LB - 42, 'italic 15px ' + SERIF, C.text);
    hline(g.px1, g.s0 - 4, LB);
    hline(g.s1 + 4, g.ax0, LB);
    producer(g, LB);
    ctx.strokeStyle = C.rule; ctx.lineWidth = 1; ctx.strokeRect(g.s0 - 3.5, LB - 11.5, g.s1 - g.s0 + 7, 23);
    var wv = win(g);
    for (var k = wv.start; k < B.log.length; k++) {
      var st = B.log[k];
      ctx.fillStyle = st === 'done' ? C.petal : st === 'busy' ? C.rose : C.text;
      ctx.fillRect(g.s0 + (k - wv.start) * STEP, LB - 8, 10, 16);
    }
    text('topic: orders', g.s0 - 3, LB - 20, '11px ' + MONO, C.soft);
    var older = 0;
    for (var j = 0; j < wv.start; j++) if (B.log[j] !== 'done') older++;
    if (older) {
      text('+' + older + ' earlier', g.s0 - 3, LB + 22, '10px ' + MONO, C.ink);
    } else {
      var px = g.s0 + (B.read - wv.start) * STEP + 5;
      if (px <= g.s1 + 5) {
        ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(px, LB + 14); ctx.lineTo(px - 4, LB + 20); ctx.lineTo(px + 4, LB + 20); ctx.closePath(); ctx.fill();
        text('offset', Math.min(Math.max(px, g.s0 + 14), g.s1 - 14), LB + 30, '10px ' + MONO, C.ink, 'center');
      }
    }
    var tx = g.s0 + Math.min(B.log.length, wv.M - 1) * STEP + 5;
    B.toTopic.forEach(function(t){ dot(g.px1 + (tx - g.px1) * t.t, LB, C.text); });
    B.fly.forEach(function(f){ dot(f.x0 + (g.ax0 - f.x0) * f.t, LB, C.ink); });
    agent(g, LB, B.slots);
  }

  function set(el, v){ v = String(v); if (el && el.textContent !== v) el.textContent = v; }
  function lag(){ var n = 0; for (var k = 0; k < B.log.length; k++) if (B.log[k] === 'pending') n++; return n; }
  function narrate(l){
    if (state === 'down') return "The agent is down. Webhook calls fail, and those events are lost. On the topic, events are stored and wait at the consumer's offset.";
    if (state === 'slow') return "The agent is slow. Webhook calls wait at the agent and time out after two seconds (the arc around each one shows the time left). On the topic, events wait at the consumer's offset and none are dropped.";
    if (l > 4) return 'The agent is back up. The consumer is working through ' + l + ' stored events, starting from its last committed offset.';
    return 'With a healthy agent, both lanes deliver every event. Make the agent slow or take it down to see where they differ.';
  }
  function stats(){
    var l = lag();
    set(S['a-done'], A.handled); set(S['a-lost'], A.lost); set(S['a-wait'], A.wait.length);
    set(S['b-done'], B.handled); set(S['b-lag'], l);
    S['a-lost'].style.color = A.lost ? C.ink : '';
    S['a-lost'].style.fontWeight = A.lost ? '600' : '';
    set(msgEl, narrate(l));
  }

  var segBtns = w.querySelectorAll('.ocv-seg button');
  segBtns.forEach(function(b){
    b.addEventListener('click', function(){
      state = b.getAttribute('data-state');
      segBtns.forEach(function(x){ x.classList.toggle('on', x === b); });
    });
  });
  var rateIn = w.querySelector('.ocv-rate input'), rateOut = w.querySelector('.ocv-rate-v');
  rateIn.addEventListener('input', function(){ rate = +rateIn.value; rateOut.textContent = rateIn.value; });
  w.querySelector('.ocv-reset').addEventListener('click', init);

  function resize(){
    var dpr = window.devicePixelRatio || 1;
    W = cv.clientWidth || 600;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(cv);
  resize();

  // Only run while on screen, and stop for good once the widget is removed.
  var visible = true, last = null;
  if (window.IntersectionObserver) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }).observe(cv);
  function frame(ts){
    if (!w.isConnected) return;
    requestAnimationFrame(frame);
    if (!visible) { last = null; return; }
    var dt = last == null ? 0 : Math.min(0.05, (ts - last) / 1000);
    last = ts;
    update(dt); draw(); stats();
  }
  requestAnimationFrame(frame);
})();
</script>`,


  // The loop diagram, in "The Agent Becomes Part of the Stream"
  'event-loop': `
${BASE_CSS}
<style>
.ocl-controls{display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;}
.ocl-check{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--oc-ink);cursor:pointer;}
.ocl-check input{accent-color:var(--oc-ink);width:15px;height:15px;}
.ocl-svg{width:100%;height:auto;display:block;margin:14px 0;}
.ocl-arrowhead{fill:none;stroke:var(--oc-ink);stroke-width:1.2;}
.ocl-e{fill:none;stroke:var(--oc-dim);stroke-width:1;}
.ocl-e.main{stroke:var(--oc-ink);}
.ocl-box{fill:var(--oc-paper);stroke:var(--oc-ink);stroke-width:1;transition:fill .25s ease;}
.ocl-pill{fill:var(--oc-paper);stroke:var(--oc-dim);stroke-width:1;transition:fill .25s ease;}
.ocl-node{cursor:pointer;}
.ocl-node:hover .ocl-box,.ocl-node:hover .ocl-pill{fill:var(--oc-blush);stroke:var(--oc-ink);}
.ocl-node.sel .ocl-box,.ocl-node.sel .ocl-pill{fill:var(--oc-blush);stroke:var(--oc-ink);stroke-width:2;}
.ocl-node:focus{outline:none;}
.ocl-node:focus-visible .ocl-box,.ocl-node:focus-visible .ocl-pill{stroke:var(--oc-ink);stroke-width:2;}
.ocl-bt{font-family:var(--oc-serif);font-size:15px;fill:var(--oc-text);}
.ocl-bs{font-size:11px;fill:var(--oc-soft);}
.ocl-pt{font-size:12px;fill:var(--oc-text);}
.ocl-el{font-size:10.5px;font-style:italic;fill:var(--oc-soft);}
.ocl-mono{font-family:var(--oc-mono);}
.ocl-node[data-node=agent].busy .ocl-box{fill:var(--oc-blush);}
.ocl-node[data-node=agent].hot .ocl-box{fill:var(--oc-petal);stroke-width:2;}
.ocl-node[data-node=flink].off .ocl-box{stroke-dasharray:4 3;}
.ocl-q{font-size:11px;font-weight:600;fill:var(--oc-ink);}
.ocl-table{margin-top:4px;}
.ocl-info{margin-top:16px;min-height:3.4em;}
.ocl-info.alert{color:var(--oc-ink);}
</style>
<div class="ocw ocl">
  <div class="ocl-controls">
    <label class="ocl-check"><input type="checkbox" class="ocl-filter" checked> Flink filter</label>
    <button class="ocw-btn ocl-pause">Pause</button>
  </div>
  <svg class="ocl-svg" viewBox="0 0 720 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Loop diagram: sources publish to Kafka topics, a Flink filter passes events that need judgment to an Orchestrate agent, which calls tools and publishes decisions to an output topic that flows back into the stream.">
    <defs>
      <marker id="ocl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path class="ocl-arrowhead" d="M1 1L9 5L1 9"/>
      </marker>
    </defs>
    <g>
      <path class="ocl-e ocl-p" data-k="src0" d="M106,43 C134,43 132,97 160,97"/>
      <path class="ocl-e ocl-p" data-k="src1" d="M106,79 C134,79 132,97 160,97"/>
      <path class="ocl-e ocl-p" data-k="src2" d="M106,115 C134,115 132,97 160,97"/>
      <path class="ocl-e ocl-p" data-k="src3" d="M106,151 C134,151 132,97 160,97"/>
      <path class="ocl-e main ocl-p" data-k="s2f" d="M310,97 L400,97" marker-end="url(#ocl-arrow)"/>
      <path class="ocl-e main ocl-p" data-k="f2a" d="M475,136 L475,236" marker-end="url(#ocl-arrow)"/>
      <path class="ocl-e main ocl-p" data-k="a2o" d="M400,280 L310,280" marker-end="url(#ocl-arrow)"/>
      <path class="ocl-e main ocl-p" data-k="o2s" d="M235,236 L235,136" marker-end="url(#ocl-arrow)"/>
      <path class="ocl-e ocl-p" data-k="t0" d="M550,280 C582,280 580,243 612,243"/>
      <path class="ocl-e ocl-p" data-k="t1" d="M550,280 C582,280 580,279 612,279"/>
      <path class="ocl-e ocl-p" data-k="t2" d="M550,280 C582,280 580,315 612,315"/>
      <path class="ocl-e ocl-p" data-k="d0" d="M160,280 C132,280 134,243 106,243"/>
      <path class="ocl-e ocl-p" data-k="d1" d="M160,280 C132,280 134,279 106,279"/>
      <path class="ocl-e ocl-p" data-k="d2" d="M160,280 C132,280 134,315 106,315"/>
      <text class="ocl-el" x="355" y="89" text-anchor="middle">raw events</text>
      <text class="ocl-el" x="485" y="184">built-in</text>
      <text class="ocl-el" x="485" y="197">event trigger</text>
      <text class="ocl-el" x="355" y="297" text-anchor="middle">publish result</text>
      <text class="ocl-el" x="225" y="184" text-anchor="end">back onto</text>
      <text class="ocl-el" x="225" y="197" text-anchor="end">the stream</text>
      <text class="ocl-el ocl-drop" x="400" y="172" text-anchor="end">filtered out</text>
    </g>
    <g class="ocl-parts"></g>
    <g>
      <g class="ocl-node" data-node="sources" tabindex="0">
        <rect class="ocl-pill" x="10" y="30" width="96" height="26" rx="2"/><text class="ocl-pt" x="58" y="47" text-anchor="middle">Shop</text>
        <rect class="ocl-pill" x="10" y="66" width="96" height="26" rx="2"/><text class="ocl-pt" x="58" y="83" text-anchor="middle">Payments</text>
        <rect class="ocl-pill" x="10" y="102" width="96" height="26" rx="2"/><text class="ocl-pt" x="58" y="119" text-anchor="middle">Shipping</text>
        <rect class="ocl-pill" x="10" y="138" width="96" height="26" rx="2"/><text class="ocl-pt" x="58" y="155" text-anchor="middle">Support</text>
      </g>
      <g class="ocl-node" data-node="stream" tabindex="0">
        <rect class="ocl-box" x="160" y="58" width="150" height="78" rx="3"/>
        <text class="ocl-bt" x="235" y="92" text-anchor="middle">Your stream</text>
        <text class="ocl-bs" x="235" y="110" text-anchor="middle">Kafka topics in Confluent</text>
      </g>
      <g class="ocl-node" data-node="flink" tabindex="0">
        <rect class="ocl-box" x="400" y="58" width="150" height="78" rx="3"/>
        <text class="ocl-bt" x="475" y="92" text-anchor="middle">Flink filter</text>
        <text class="ocl-bs ocl-fsub" x="475" y="110" text-anchor="middle">keeps what needs judgment</text>
      </g>
      <g class="ocl-node" data-node="agent" tabindex="0">
        <rect class="ocl-box" x="400" y="236" width="150" height="88" rx="3"/>
        <text class="ocl-bt" x="475" y="268" text-anchor="middle">Orchestrate agent</text>
        <text class="ocl-bs" x="475" y="286" text-anchor="middle">decides, acts, escalates</text>
        <text class="ocl-q ocl-mono" x="475" y="308" text-anchor="middle"></text>
      </g>
      <g class="ocl-node" data-node="output" tabindex="0">
        <rect class="ocl-box" x="160" y="236" width="150" height="88" rx="3"/>
        <text class="ocl-bt" x="235" y="274" text-anchor="middle">agent.decisions</text>
        <text class="ocl-bs" x="235" y="292" text-anchor="middle">results back on the stream</text>
      </g>
      <g class="ocl-node" data-node="tools" tabindex="0">
        <rect class="ocl-pill" x="612" y="230" width="94" height="26" rx="2"/><text class="ocl-pt" x="659" y="247" text-anchor="middle">Slack</text>
        <rect class="ocl-pill" x="612" y="266" width="94" height="26" rx="2"/><text class="ocl-pt" x="659" y="283" text-anchor="middle">Email</text>
        <rect class="ocl-pill" x="612" y="302" width="94" height="26" rx="2"/><text class="ocl-pt" x="659" y="319" text-anchor="middle">CRM</text>
      </g>
      <g class="ocl-node" data-node="downstream" tabindex="0">
        <rect class="ocl-pill" x="10" y="230" width="96" height="26" rx="2"/><text class="ocl-pt" x="58" y="247" text-anchor="middle">Analytics</text>
        <rect class="ocl-pill" x="10" y="266" width="96" height="26" rx="2"/><text class="ocl-pt" x="58" y="283" text-anchor="middle">Audit</text>
        <rect class="ocl-pill" x="10" y="302" width="96" height="26" rx="2"/><text class="ocl-pt" x="58" y="319" text-anchor="middle">Other services</text>
      </g>
    </g>
  </svg>
  <table class="ocw-table ocl-table">
    <thead><tr><th>Raw events</th><th>Filtered out</th><th>Agent runs</th><th>Wasted runs</th><th>Queue</th></tr></thead>
    <tbody><tr><td data-s="raw">0</td><td data-s="filtered">0</td><td data-s="runs">0</td><td data-s="wasted">0</td><td data-s="queue">0</td></tr></tbody>
  </table>
  <p class="ocw-prose ocl-info">Select a box to see what it does in the loop.</p>
</div>
<script>
(function(){
  var root = (document.currentScript && document.currentScript.parentNode) || document;
  var w = root.querySelector('.ocl'); if (!w) return;
  var NS = 'http://www.w3.org/2000/svg';
  var CS = getComputedStyle(w);
  function tok(name, fallback){ return CS.getPropertyValue(name).trim() || fallback; }
  var C = { ink: tok('--oc-ink', '#c21e5a'), text: tok('--oc-text', '#2b1220'), dim: tok('--oc-dim', '#d9a3b8'), petal: tok('--oc-petal', '#f7c3d6') };

  var DEFAULT_INFO = 'Select a box to see what it does in the loop.';
  var INFO = {
    sources: "Your shop, payments, shipping and support systems keep publishing the same way they do today. Adding an agent doesn't change anything upstream.",
    stream: 'The Kafka topics you already run in Confluent. Events are stored and buffered, so nothing is dropped while the agent is busy.',
    flink: 'A Flink job keeps only the events that need judgment and writes them to their own topic. Everything else stays with your plain consumers.',
    agent: "Orchestrate's built-in event trigger listens to the filtered topic for the key you chose, like the order ID. The agent reads context, calls tools and waits for a person when it should.",
    tools: "Slack, email, CRM and ticketing. The agent acts in these apps through Orchestrate's existing connections, so you don't write the integrations yourself.",
    output: 'The agent publishes what it did as an event, so its decisions get the same retention as everything else on the stream. Orchestrate also logs every action the agent takes and the reasoning behind it.',
    downstream: "Analytics can count the agent's decisions, auditors can review them, and other services can react to them without knowing an agent was involved."
  };
  var ALERT = 'With the filter off, the agent runs on every raw event, including page views and receipts. The queue keeps growing, most runs do nothing useful, and each one still costs money.';

  var paths = {};
  w.querySelectorAll('.ocl-p').forEach(function(p){ paths[p.getAttribute('data-k')] = { el: p, len: p.getTotalLength() }; });
  var layer = w.querySelector('.ocl-parts');
  var nodes = {}; w.querySelectorAll('.ocl-node').forEach(function(nd){ nodes[nd.getAttribute('data-node')] = nd; });
  var S = {}; w.querySelectorAll('[data-s]').forEach(function(el){ S[el.getAttribute('data-s')] = el; });
  var info = w.querySelector('.ocl-info');
  var qText = w.querySelector('.ocl-q');
  var fsub = w.querySelector('.ocl-fsub'), drop = w.querySelector('.ocl-drop');
  var pauseBtn = w.querySelector('.ocl-pause');

  var parts = [], queue = [], busy = null, acc = 0;
  var filterOn = true, running = true, selected = null;
  var n = { raw: 0, filtered: 0, runs: 0, wasted: 0 };

  function circle(r, fill){
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', r); c.setAttribute('fill', fill);
    layer.appendChild(c); return c;
  }
  function send(key, r, fill, done){
    var p = paths[key], el = circle(r, fill), pt = p.el.getPointAtLength(0);
    el.setAttribute('cx', pt.x); el.setAttribute('cy', pt.y);
    parts.push({ p: p, el: el, d: 0, v: 150, done: done });
  }
  function fade(x, y){ parts.push({ fade: true, x: x, y: y, life: 0.8, el: circle(2.5, C.dim) }); }

  function spawnRaw(){
    n.raw++;
    send('src' + Math.floor(Math.random() * 4), 2.5, C.dim, function(){ send('s2f', 2.5, C.dim, atFlink); });
  }
  function atFlink(){
    var judge = Math.random() < 0.15;
    if (judge) send('f2a', 3.5, C.ink, function(){ queue.push(true); });
    else if (!filterOn) send('f2a', 2.5, C.dim, function(){ queue.push(false); });
    else { n.filtered++; fade(408 + Math.random() * 24, 140); }
  }
  function finish(real){
    if (real) {
      var k = 1 + Math.floor(Math.random() * 2);
      for (var j = 0; j < k; j++) send('t' + Math.floor(Math.random() * 3), 2.5, C.ink);
    }
    var col = real ? C.text : C.petal, r = real ? 3.5 : 2.5;
    send('a2o', r, col, function(){
      send('o2s', r, col);
      send('d' + Math.floor(Math.random() * 3), 2.5, col);
    });
  }

  function update(dt){
    acc += dt;
    while (acc >= 0.22) { acc -= 0.22; if (parts.length < 260) spawnRaw(); }

    if (!busy && queue.length) busy = { real: queue.shift(), t: 0 };
    if (busy) {
      busy.t += dt;
      if (busy.t >= 0.9) { n.runs++; if (!busy.real) n.wasted++; finish(busy.real); busy = null; }
    }

    for (var i = parts.length - 1; i >= 0; i--) {
      var q = parts[i];
      if (q.fade) {
        q.life -= dt; q.y += 40 * dt;
        q.el.setAttribute('cx', q.x); q.el.setAttribute('cy', q.y);
        q.el.setAttribute('opacity', Math.max(0, q.life / 0.8));
        if (q.life <= 0) { q.el.remove(); parts.splice(i, 1); }
        continue;
      }
      q.d += q.v * dt;
      var pt = q.p.el.getPointAtLength(Math.min(q.d, q.p.len));
      q.el.setAttribute('cx', pt.x); q.el.setAttribute('cy', pt.y);
      if (q.d >= q.p.len) { q.el.remove(); parts.splice(i, 1); if (q.done) q.done(); }
    }
  }

  function set(el, v){ v = String(v); if (el && el.textContent !== v) el.textContent = v; }
  function render(){
    set(S.raw, n.raw.toLocaleString()); set(S.filtered, n.filtered.toLocaleString());
    set(S.runs, n.runs.toLocaleString()); set(S.wasted, n.wasted.toLocaleString());
    set(S.queue, queue.length);
    var hot = queue.length > 6;
    nodes.agent.classList.toggle('busy', !!busy);
    nodes.agent.classList.toggle('hot', hot);
    set(qText, queue.length ? 'queue: ' + queue.length : '');
    S.wasted.style.color = n.wasted ? C.ink : '';
    S.queue.style.color = hot ? C.ink : '';
  }

  function showInfo(){
    info.classList.toggle('alert', !filterOn && !selected);
    info.textContent = selected ? INFO[selected] : (filterOn ? DEFAULT_INFO : ALERT);
  }

  Object.keys(nodes).forEach(function(k){
    function choose(){
      selected = k;
      Object.keys(nodes).forEach(function(o){ nodes[o].classList.toggle('sel', o === k); });
      showInfo();
    }
    nodes[k].addEventListener('click', choose);
    nodes[k].addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); } });
  });

  w.querySelector('.ocl-filter').addEventListener('change', function(e){
    filterOn = e.target.checked;
    nodes.flink.classList.toggle('off', !filterOn);
    fsub.textContent = filterOn ? 'keeps what needs judgment' : 'off: everything passes';
    drop.style.opacity = filterOn ? '1' : '0';
    selected = null;
    Object.keys(nodes).forEach(function(o){ nodes[o].classList.remove('sel'); });
    showInfo();
  });

  function setRunning(on){ running = on; pauseBtn.textContent = on ? 'Pause' : 'Play'; }
  pauseBtn.addEventListener('click', function(){ setRunning(!running); });
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) setRunning(false);

  // Only run while on screen, and stop for good once the widget is removed.
  var visible = true, last = null;
  if (window.IntersectionObserver) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }).observe(w);
  function frame(ts){
    if (!w.isConnected) return;
    requestAnimationFrame(frame);
    if (!visible || !running) { last = null; return; }
    var dt = last == null ? 0 : Math.min(0.05, (ts - last) / 1000);
    last = ts;
    update(dt); render();
  }
  requestAnimationFrame(frame);
})();
</script>`,

};
