// Page markup, kept as static HTML. lib/engine.js fills the elements that have ids.
// Each .sc is one scene of the zoom journey; data-z is how near a piece is (it leaves sooner).
export const html = `<div id="fly"><div class="cam">
<div id="rings" aria-hidden="true"></div><div id="flyers" aria-hidden="true"></div>
<header id="hero" class="sc" data-seg="Open">
  <div class="bgv" id="bgv" aria-hidden="true" data-z="-.35"></div>
  <div class="wrap hcopy">
    <div class="avail" data-z=".7"><i></i>Available for new projects</div>
    <h1 data-z=".4">Edits people watch to the end.</h1>
    <p class="lead" data-z=".2">I’m Asjad Ali, the editor behind Vivid Jad. I cut talking heads, explainers, documentaries, real estate and YouTube videos from raw footage to final export.</p>
    <div class="hrow" data-z=".1"><a class="btn pri" href="#reel">Play the showreel</a><a class="btn sec" href="/portfolio">See all work</a></div>
  </div>
  <div class="wrap" data-z=".9">
    <div class="hname"><span id="hname"></span><span class="tc" id="htc">00:00:00:00</span></div>
    <div class="hs" id="hs"></div>
  </div>
</header>
<section class="sc " id="reel" data-seg="Showreel"><div class="wrap in">
<div class="fw" data-z="0"><div id="showreel"></div></div>
<div class="under" data-z=".5"><span><b>Showreel for Slvn.</b> Edited by Vivid Jad</span><span>Best with sound on</span></div>
</div></section>
<section class="sc " id="h-about" data-seg="Editor"><div class="wrap in">
<div class="intro">
<div class="port" data-z="0"><img src="/asjad-ali.webp" alt="Asjad Ali, video editor" width="720" height="720"></div>
<div>
<h2 data-z=".5">Hello, I’m Asjad</h2>
<p class="lead" data-z=".25">A video editor with 3 years of experience who turns raw footage into stories people stop scrolling for. I find the hook, cut the noise, then pace, grade and mix until every frame earns its place.</p>
<div class="facts" data-z=".6"><div><b>Any format</b><span>Reels, YouTube, ads, documentaries and more</span></div><div><b>Any aspect ratio</b><span>9:16, 16:9, 1:1, 4:5 or your own size</span></div></div>
<div class="hrow" data-z=".8"><a class="btn sec" href="/about">How I work</a></div>
</div>
</div>
</div></section>
<section class="sc cut" data-cut="talking" id="cuts" data-seg="Work"><div class="wrap in">
<div class="head"><h2 data-z=".35">Talking head</h2><p class="lead" data-z=".1">Personal brands, founders and reels.</p></div>
<div class="pair" id="ph2"></div>
</div></section>
<section class="sc cut" data-cut="ecom"><div class="wrap in">
<div class="head"><h2 data-z=".35">E-commerce explainers</h2><p class="lead" data-z=".1">Data that’s easy to follow, without the lecture. SaaS, Shopify and long-form education.</p></div>
<div class="row"><div class="fw stage" data-z="0"></div><ul class="bin" data-z=".55"></ul></div>
</div></section>
<section class="sc cut" data-cut="doc"><div class="wrap in">
<div class="head"><h2 data-z=".35">Documentary</h2><p class="lead" data-z=".1">Music, pacing and a real arc. Teasers, stories and real events.</p></div>
<div class="row"><div class="fw stage" data-z="0"></div><ul class="bin" data-z=".55"></ul></div>
</div></section>
<section class="sc cut"><div class="wrap in">
<div class="head"><h2 data-z=".35">Real estate</h2><p class="lead" data-z=".1">From the aerial to the front door in one move. Property reels, city guides and long-form.</p></div>
<div class="split">
<div class="sl" data-cut="estate"><h3 data-z=".3">Long-form</h3><div class="fw stage" data-z="0"></div><ul class="bin" data-z=".55"></ul></div>
<div class="sr"><h3 data-z=".3">Reels</h3><div class="reels" id="reels"></div></div>
</div>
</div></section>
<section class="sc cut" data-cut="yt"><div class="wrap in">
<div class="head"><h2 data-z=".35">YouTube automation</h2><p class="lead" data-z=".1">Paced for retention from the first second. Faceless channels, short and long.</p></div>
<div class="row"><div class="fw stage" data-z="0"></div><ul class="bin" data-z=".55"></ul></div>
</div></section>
<section class="sc " id="craft" data-seg="Craft"><div class="wrap in">
<div class="head"><h2 data-z=".35">One editor. Every detail handled.</h2><p class="lead" data-z=".1">Story, captions, colour and sound, all in one place from the raw folder to the final export.</p></div>
<div class="bento"><article data-z="0" class="bx b4">
        <div class="gr" id="grade" style="--p:50%">
          <img src="/thumbs/1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4.jpg" alt="Aerial view of Dallas-Fort Worth from a real estate edit" width="960" height="540" loading="lazy">
          <img class="fl" src="/thumbs/1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4.jpg" alt="" aria-hidden="true" width="960" height="540" loading="lazy">
          <span class="gt l">Flat</span><span class="gt r">Graded</span><b class="gh2"></b>
          <input type="range" min="0" max="100" value="50" aria-label="Compare a flat look with a colour grade">
        </div>
        <div class="bt"><h3>Colour that sells the shot</h3><p>Drag the handle to see what a grade changes. Simulated on a finished frame.</p></div>
      </article><article data-z=".5" class="bx b2">
        <div class="capd" aria-hidden="true"><span>make</span><span>them</span><span>stop</span><span>scrolling</span></div>
        <div class="bt"><h3>Captions that keep pace</h3><p>Word by word, timed to the voice, easy to read on a phone.</p></div>
      </article></div>
</div></section>
<section class="sc "><div class="wrap in">
<div class="head"><h2 data-z=".35">Heard, framed, delivered</h2></div>
<div class="bento"><article data-z=".4" class="bx b2">
        <div class="mix" aria-hidden="true"><div><em>Voice</em><i style="--h:25%;--d:-0.00s"></i><i style="--h:64%;--d:-0.23s"></i><i style="--h:29%;--d:-0.46s"></i><i style="--h:68%;--d:-0.69s"></i><i style="--h:33%;--d:-0.92s"></i><i style="--h:72%;--d:-0.21s"></i><i style="--h:37%;--d:-0.44s"></i><i style="--h:76%;--d:-0.67s"></i><i style="--h:41%;--d:-0.90s"></i><i style="--h:80%;--d:-0.19s"></i><i style="--h:45%;--d:-0.42s"></i><i style="--h:84%;--d:-0.65s"></i><i style="--h:49%;--d:-0.88s"></i><i style="--h:88%;--d:-0.17s"></i><i style="--h:53%;--d:-0.40s"></i><i style="--h:92%;--d:-0.63s"></i><i style="--h:57%;--d:-0.86s"></i><i style="--h:96%;--d:-0.15s"></i></div><div><em>Music</em><i style="--h:25%;--d:-0.00s"></i><i style="--h:64%;--d:-0.23s"></i><i style="--h:29%;--d:-0.46s"></i><i style="--h:68%;--d:-0.69s"></i><i style="--h:33%;--d:-0.92s"></i><i style="--h:72%;--d:-0.21s"></i><i style="--h:37%;--d:-0.44s"></i><i style="--h:76%;--d:-0.67s"></i><i style="--h:41%;--d:-0.90s"></i><i style="--h:80%;--d:-0.19s"></i><i style="--h:45%;--d:-0.42s"></i><i style="--h:84%;--d:-0.65s"></i><i style="--h:49%;--d:-0.88s"></i><i style="--h:88%;--d:-0.17s"></i><i style="--h:53%;--d:-0.40s"></i><i style="--h:92%;--d:-0.63s"></i><i style="--h:57%;--d:-0.86s"></i><i style="--h:96%;--d:-0.15s"></i></div><div><em>Effects</em><i style="--h:25%;--d:-0.00s"></i><i style="--h:64%;--d:-0.23s"></i><i style="--h:29%;--d:-0.46s"></i><i style="--h:68%;--d:-0.69s"></i><i style="--h:33%;--d:-0.92s"></i><i style="--h:72%;--d:-0.21s"></i><i style="--h:37%;--d:-0.44s"></i><i style="--h:76%;--d:-0.67s"></i><i style="--h:41%;--d:-0.90s"></i><i style="--h:80%;--d:-0.19s"></i><i style="--h:45%;--d:-0.42s"></i><i style="--h:84%;--d:-0.65s"></i><i style="--h:49%;--d:-0.88s"></i><i style="--h:88%;--d:-0.17s"></i><i style="--h:53%;--d:-0.40s"></i><i style="--h:92%;--d:-0.63s"></i><i style="--h:57%;--d:-0.86s"></i><i style="--h:96%;--d:-0.15s"></i></div></div>
        <div class="bt"><h3>A proper sound mix</h3><p>Clean voice first, then music and effects around it.</p></div>
      </article><article data-z="0" class="bx b2">
        <div class="fmt" aria-hidden="true"><div class="f1"><b>16:9</b></div><div class="f3"><b>1:1</b></div><div class="f4"><b>4:5</b></div><div class="f2"><b>9:16</b></div></div>
        <div class="bt"><h3>Framed for the platform</h3><p>Widescreen, vertical, square or any other size your platform needs.</p></div>
      </article><a data-z=".7" class="bx b2 cta" href="/contact">
        <span class="arr" aria-hidden="true">↗</span>
        <div class="bt"><h3>Have footage ready?</h3><p>Tell me about the project and send your folder link.</p></div>
      </a></div>
</div></section>
<section class="sc " id="edit" data-seg="Timeline"><div class="wrap in">
<div class="head"><h2 data-z=".35">Every layer has a job</h2><p class="lead" data-z=".1">Picture, titles, voice, music and effects, stacked into one finished edit.</p></div>
<div data-z="0" class="tl" id="tl" aria-hidden="true">
      <div class="ru"><span>00:00</span><span>00:15</span><span>00:30</span><span>00:45</span><span>01:00</span></div>
      <div id="tracks"></div>
      <i class="phd" id="phd"></i>
    </div>
</div></section>
<section class="sc " id="services" data-seg="Services"><div class="wrap in">
<div class="head"><h2 data-z=".35">What I edit</h2></div>
<div class="cells" id="notes" data-z="0"></div>
</div></section>
<section class="sc mark"><div class="wrap in">
<div data-z="0" class="wm"><svg viewBox="80 20 840 190" role="img" aria-label="Vivid Jad"><defs><radialGradient id="wmg" gradientUnits="userSpaceOnUse" cx="500" cy="120" r="200"><stop offset="0" stop-color="#f7f5f0"/><stop offset=".3" stop-color="#ddd6c7"/><stop offset=".62" stop-color="#a39b88" stop-opacity=".55"/><stop offset="1" stop-color="#c4bba8" stop-opacity="0"/></radialGradient></defs><text class="wmo" x="500" y="180" text-anchor="middle">Vivid Jad</text><text class="wmf" x="500" y="180" text-anchor="middle" fill="url(#wmg)">Vivid Jad</text></svg></div>
</div></section>
<section class="sc " id="h-contact" data-seg="Contact"><div class="wrap in">
<div class="endh"><h2 data-z=".3">Let’s cut something together</h2><p class="lead" data-z=".1">Send me the folder and the goal. I’ll tell you how I would edit it.</p></div>
<div data-z="0" class="crow">
      <a class="cc" href="https://wa.me/923192423938"><small>WhatsApp</small><b>+92 319 2423938</b></a>
      <a class="cc wide" href="mailto:maeditor15@gmail.com"><small>Email</small><b>maeditor15@gmail.com</b></a>
      <a class="cc" href="https://www.upwork.com/freelancers/~011a7bf278516e4e4d"><small>Upwork</small><b>Hire on Upwork</b></a>
      <a class="cc" href="https://www.fiverr.com/asjadali15"><small>Fiverr</small><b>@asjadali15</b></a>
      <a class="cc" href="https://discord.com/users/1424500341067747448"><small>Discord</small><b>m.asjadali_94705</b></a>
      <a class="cc" href="https://www.instagram.com/ma.editor15/"><small>Instagram</small><b>@ma.editor15</b></a>
      <a class="cc" href="https://www.linkedin.com/in/asjad-ali-565809395"><small>LinkedIn</small><b>Asjad Ali</b></a>
    </div>
<div class="foot"><span>© 2026 Vivid Jad, Asjad Ali</span><span id="pk">Pakistan</span><a href="/privacy">Privacy policy</a></div>
</div></section>
</div></div>`;
