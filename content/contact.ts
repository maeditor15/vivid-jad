// Page markup, kept as static HTML. lib/engine.js fills the elements that have ids.
export const html = `<header class="ph1" data-seg="Contact">
  <div class="wrap"><h1>Tell me what you shot</h1><p class="lead">Fill in the project brief, or pick any channel to reach me directly. WhatsApp is the fastest.</p></div>
</header>
<section data-seg="Project brief" style="padding-top:0">
  <div class="wrap ctg">
    <div class="ctags">
      <a class="ctag" href="https://wa.me/923192423938"><small>WhatsApp</small><b>+92 319 2423938</b></a>
      <a class="ctag" href="mailto:maeditor15@gmail.com"><small>Email</small><b>maeditor15@gmail.com</b></a>
      <a class="ctag" href="https://www.upwork.com/freelancers/~011a7bf278516e4e4d"><small>Upwork</small><b>Hire on Upwork</b></a>
      <a class="ctag" href="https://www.fiverr.com/asjadali15"><small>Fiverr</small><b>@asjadali15</b></a>
      <a class="ctag" href="https://discord.com/users/1424500341067747448"><small>Discord</small><b>m.asjadali_94705</b></a>
      <a class="ctag" href="https://www.instagram.com/ma.editor15/"><small>Instagram</small><b>@ma.editor15</b></a>
      <a class="ctag" href="https://www.linkedin.com/in/asjad-ali-565809395"><small>LinkedIn</small><b>Asjad Ali</b></a>
    </div>
    <form class="slate" id="slate" novalidate>
      <h2>Project brief</h2>
      <label>Your name<input id="f-name" name="name" autocomplete="name" placeholder="Sara from Acme" required></label>
      <label>Type of video<select id="f-type" name="type"><option>Talking head / reels</option><option>E-commerce explainer</option><option>Documentary / story</option><option>Real estate</option><option>YouTube automation</option><option>Something else</option></select></label>
      <div class="two"><label>Deadline<input id="f-date" name="deadline" placeholder="Next Friday"></label>
      <label>How many videos<input id="f-count" name="count" placeholder="8 reels a month"></label></div>
      <label>Footage link (optional)<input id="f-link" name="link" placeholder="Drive or Dropbox link"></label>
      <label>What should it feel like?<textarea id="f-msg" name="message" rows="4" placeholder="Goal, audience, references"></textarea></label>
      <p class="ferr" id="ferr" role="alert"></p>
      <button class="btn pri act" type="submit">Build my message</button>
    </form>
  </div>
  <div class="wrap">
    <div id="out" hidden>
      <div class="outc">
        <h3>Your message is ready</h3>
        <pre id="outtx"></pre>
        <div class="hrow"><a class="btn pri" id="wa" href="https://wa.me/923192423938">Send on WhatsApp</a><button class="btn sec" type="button" id="cp">Copy message</button></div>
        <p class="sm" id="cpst">Nothing is sent from this page. WhatsApp opens with the message filled in, and you press send.</p>
      </div>
    </div>
  </div>
</section>
<section class="end"><div class="wrap"><div class="wm"><svg viewBox="80 20 840 190" role="img" aria-label="Vivid Jad"><defs><radialGradient id="wmg" gradientUnits="userSpaceOnUse" cx="500" cy="120" r="200"><stop offset="0" stop-color="#f7f5f0"/><stop offset=".3" stop-color="#ddd6c7"/><stop offset=".62" stop-color="#a39b88" stop-opacity=".55"/><stop offset="1" stop-color="#c4bba8" stop-opacity="0"/></radialGradient></defs><text class="wmo" x="500" y="180" text-anchor="middle">Vivid Jad</text><text class="wmf" x="500" y="180" text-anchor="middle" fill="url(#wmg)">Vivid Jad</text></svg></div>
    <div class="foot"><span>© 2026 Vivid Jad, Asjad Ali</span><span id="pk">Pakistan</span><a href="/privacy">Privacy policy</a></div></div></section>`;
