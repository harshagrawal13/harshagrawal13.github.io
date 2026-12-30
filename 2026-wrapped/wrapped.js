// The lists. Per pick: title, note (one line), image, video (optional, image is its cover), link (optional).
const LISTS = [
  { id: "books",  shape: "poster", picks: [
    { title: "The Picture of Dorian Gray", image: "/2026-wrapped/img/dorian-gray.jpg", link: "https://books.apple.com/us/book/the-picture-of-dorian-gray/id374207504", note: "Introduction to gothic/philosophical fiction. Prose vivid like no other book I've read before. Absolutely brilliant." },
    { title: "Harry Potter and the Half-Blood Prince", image: "/2026-wrapped/img/half-blood-prince.jpg", link: "https://www.audible.co.uk/pd/B0F14YJH7J", note: "Full-cast audiobook. Easily the best audiobook experience period. It even surpasses the Stephen Fry narration. Voice acting and the production quality is phenomenal." },
    { title: "The Infinity Machine", image: "/2026-wrapped/img/infinity-machine.jpg", link: "https://books.apple.com/us/book/the-infinity-machine/id6752317741", note: "Audiobook. Gives an excellent history lesson on all important people and events on the modern AI race from Sutton, RL, Deep Learning, Google as well as a well-rounded history on Demis. Would highly recommend." },
  ] },
  { id: "shows",  shape: "poster", picks: [
    { title: "Rome, Season 1", image: "/2026-wrapped/img/rome.jpg", link: "https://www.imdb.com/title/tt0384766/", note: "Visually & directorially stunning. Felt like watching GOT for the first time. This is such an underrated show that I think everyone will enjoy. It's beautiful to see and has crisp dialogues." },
    { title: "Dar-e-Nijaat", image: "/2026-wrapped/img/dar-e-nijaat.jpg", link: "https://www.imdb.com/title/tt43732092/", note: "Character arcs so beautifully fleshed. The payoffs are incredibly satisfying. Disagree with the messaging of the show." },
    { title: "A Knight of the Seven Kingdoms", image: "/2026-wrapped/img/knight.jpg", link: "https://www.imdb.com/title/tt27497448/", note: "Such a heartfelt comfort watch. The penultimate episode is probably one of the best GOT universe episodes." },
  ] },
  { id: "movies", shape: "poster", picks: [
    { title: "Ran (Akira Kurosawa)", image: "/2026-wrapped/img/ran.jpg", link: "https://www.imdb.com/title/tt0089881/", note: "This is also the year I discovered Akira Kurosawa. I saw an Insta reel of this movie and I knew I'd seen something otherworldly. Every single frame of this movie is picture perfect and beautiful. I have absolutely no idea how Kurosawa filmed this movie. An impeccable adaptation of King Lear and one of the best samurai shonen movies I've seen." },
    { title: "You Can See Everything (Nathan Fielder & Lance Oppenheim)", image: "/2026-wrapped/img/you-can-see-everything.jpg", link: "https://www.imdb.com/title/tt45368240/", note: "What a singular film. I've never seen Nathan's earlier work which made this movie stand out even more. I didn't think you could extract much more out of the Theranos / Elizabeth story than The Dropout but boy o boy was I wrong. I'm equally impressed about Nathan the interviewer / actor as I am about the direction and beautiful cinematography of this movie that Lance has done. I need 3 more rewatches of this movie." },
    { title: "The Wind Rises (Hayao Miyazaki)", image: "/2026-wrapped/img/the-wind-rises.jpg", link: "https://www.imdb.com/title/tt2013293/", note: "This is the movie I sobbed for. I think there have been 2-3 other movies that I've ever cried at. I sobbed while watching this when this one particular scene arrives. I think this is such an underrated Ghibli edition. The soundtrack is so heart-achingly good." },
  ] },
  { id: "albums", shape: "square", picks: [
    { title: "Mughal-e-Azam (Naushad)", image: "/2026-wrapped/img/mughal-e-azam.jpg", link: "https://music.apple.com/in/album/mughal-e-azam-original-motion-picture-soundtrack/1360815960", note: "This year I discovered Mughal-e-Azam and Naushad and it blew me away. This album feels like it's locked in a time capsule and captures the pinnacle of semi-classical melodies and Lata's voice. It makes you feel like you're in Akbar's court listening to a live performance. I don't think it gets any better. Every single song is epic." },
    { title: "Main Vaapas Aaunga (A.R. Rahman)", image: "/2026-wrapped/img/main-vaapas-aaunga.jpg", link: "https://music.apple.com/in/album/main-vaapas-aaunga-original-motion-picture-soundtrack/6778782199", note: "This is the Rahman album I've been waiting for ever since Tamasha. Chamkila's album felt like a prep for this album. Rahman is so fresh as he is usually but this time all the songs land. It's beautiful and timeless." },
    { title: "Dar-e-Nijaat Soundtrack (Naveed Nashad)", image: "/2026-wrapped/img/alvida-alvida.jpg", link: "https://music.apple.com/in/album/alvida-alvida-from-dar-e-nijaat/6795516881", note: "Naveed Nashad must be high on crack when he composed this OST. This is so incredibly addicting. I especially have been addicted to the three songs that Nabeel Shaukat Ali has sung. Alvida Alvida has been stuck on repeat on my YT Music for the past month." },
  ] },
  { id: "songs", shape: "square", picks: [
    { title: "Phir Le Aya Dil (Arijit Singh)", image: "/2026-wrapped/img/barfi.jpg", link: "https://music.apple.com/in/album/phir-le-aya-dil-reprise/554640982?i=554641151", note: "I feel like I rediscovered the brilliance of Arijit Singh this year. This song has clearly been the song on repeat the entire year. It's surprising because I've loved this song for so many years and yet it's still on top (not my all time fav ofc. you all know which song that is)." },
    { title: "Ishq (Atif Aslam)", image: "/2026-wrapped/img/subah-aye-na.jpg", link: "https://music.apple.com/in/album/ishq/6790487985?i=6790488203", note: "I didn't imagine myself putting an Atif Aslam song on my top songs for the year but I couldn't help it. The Punjabi bol, melody, and the vocals are phenomenal." },
    { title: "Alvida Alvida (Nabeel Shaukat Ali)", image: "/2026-wrapped/img/alvida-alvida.jpg", link: "https://music.apple.com/in/album/alvida-alvida-from-dar-e-nijaat/6795516881", note: "I love how the song has different stages like a journey which culminates in the qawwali ending. Absolutely beautiful." },
  ] },
  { id: "concerts", shape: "wide trio video", picks: [
    { title: "Sonu Nigam, Wembley Arena", image: "/2026-wrapped/img/sonu-nigam.jpg", video: "/2026-wrapped/video/sonu-nigam.mp4", note: "It has been a dream to listen to Sonu live. I thought I'd built up too much expectation but the concert surpassed even those expectations. This will always be a concert incredibly close to my heart." },
    { title: "Nile Rodgers, Abbey Road Studios", image: "/2026-wrapped/img/nile-rodgers.jpg", video: "/2026-wrapped/video/nile-rodgers.mp4", note: "I had the privilege to attend an auction at the coveted Abbey Road Studios organized by the We Are Family Foundation, which selected me as part of their Global Teen Leaders program 7 years ago. The night ended with Nile performing with his band Chic on some absolute bangers." },
    { title: "Hayao Miyazaki's Dreams, Mystery Ensemble", image: "/2026-wrapped/img/miyazaki-dreams.jpg", video: "/2026-wrapped/video/miyazaki-dreams.mp4", note: "I attended a Ghibli orchestra this year, also a long-time dream, and I absolutely loved it. Joe Hisaishi has been just as important for Miyazaki's films as Miyazaki himself. The score is one of the reasons I love Ghibli so much. The orchestra was set in a church and was quite intimate." },
  ] },
  { id: "podcast episodes", shape: "wide trio video", picks: [
    { title: "Rich Sutton x Dwarkesh", image: "/2026-wrapped/img/sutton.jpg", link: "https://youtu.be/21EYKqUsPfg", note: "I actually think this episode came out at the end of 2025 but much of how I view agents and where AGI is going is defined by Sutton's bitter lesson. I think this podcast really rigorously surfaced his idea and went into the necessary nuance." },
    { title: "Ada Palmer x Dwarkesh on Machiavelli", image: "/2026-wrapped/img/palmer.jpg", link: "https://youtu.be/U1FrhkLQnCI", note: "Loved how Ada went into the necessary nuance to explain Machiavelli along with the important historical context. It reinvigorated my interest in philosophy. One of the goals in 2027 is to get back into reading History or Philosophy." },
    { title: "Ed Hughes x MLST", image: "/2026-wrapped/img/hughes.jpg", link: "https://youtu.be/P4bYjTJvD28", note: "I had randomly downloaded this MLST podcast and was listening to it on the flight when I realised I had already met Ed. This is such a fascinating breakdown of intelligence, creativity, and what leads to the pursuit of new hypotheses. Absolutely brilliant." },
  ] },
  { id: "AI agents", shape: "square", picks: [
    { title: "Claude", image: "/2026-wrapped/img/claude.jpg", link: "https://apps.apple.com/gb/app/claude-by-anthropic/id6473753684", note: "I was a heavy Claude Max user for the first half of 2026 and purposefully stuck to Claude. Opus 5 was legendary and didn't bio-block me. My relationship with Claude took a downturn after July or when they released Opus 5.5, which made it pretty much unusable for bio tasks. But for the last month, ever since I got into the Life Sciences Verified Program, Claude Projects has become my go-to workflow. There is some magic in the Claude desktop workflow that I can't seem to find elsewhere. I do have my reservations about Anthropic as a company and their practices." },
    { title: "T3 Code", image: "/2026-wrapped/img/t3-code.jpg", link: "https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824", note: "I give credit to my colleagues for introducing T3 Code to me. T3 Code was there for me after my breakup with Claude when no one else was. T3 had everything I could ever need and was perfect but just didn't have the magic of the Claude desktop app. I'm sorry T3." },
    { title: "Neon", image: "/2026-wrapped/img/neon.jpg", link: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/", note: "I only like the model Neon. I strongly dislike Gemini and Antigravity as a product, to the point that it's unusable. I'm glad I used Neon through T3 Code but ever since I got back together with Claude, I don't miss Neon at all." },
  ] },
  { id: "cities", shape: "wide pair",   picks: [
    { title: "Kotor, Montenegro", image: "/2026-wrapped/img/kotor.jpg", note: "Beautiful red-cobblestoned city. Picture perfect beaches. Feels otherworldly." },
    { title: "Edinburgh, Scotland", image: "/2026-wrapped/img/edinburgh.jpg", note: "This was a long overdue city that I absolutely loved. There is some mysticism in the air that I couldn't explain. I felt like you would buy a flat in a beautiful building and write a novel." },
  ] },
  { id: "meals", shape: "wide trio", picks: [
    { title: "Thai Green Curry", image: "/2026-wrapped/img/green-curry.jpg", note: "I think green curry wins because it was simply my default Deliveroo order choice throughout the year. I can't get enough of this." },
    { title: "Omelette", image: "/2026-wrapped/img/omelette.jpg", note: "I started eating eggs this year and my flatmate taught me how to make an omelette with onions and cheese. I regret living so long without eggs." },
    { title: "Pho", image: "/2026-wrapped/img/pho.jpg", note: "I also discovered Pho this year and it's just an incredibly special meal for me." },
  ] },
  { id: "beverages", shape: "wide trio", picks: [
    { title: "Red Bull", image: "/2026-wrapped/img/red-bull.jpg", note: "My friends won't be happy with this answer but Red Bull was clearly my weapon of choice this year. My goal is for this to not be the case in 2027. If someone starts selling Red Bull without the caffeine, I'd instantly switch." },
    { title: "Iced Latte", image: "/2026-wrapped/img/iced-latte.jpg", note: "After Red Bull, this has been my go-to drink. I'm sorry my chai lover friends but a latte supersedes chai for me. I do like my coffee sweet." },
    { title: "Diet Coke", image: "/2026-wrapped/img/diet-coke.jpg", note: "This comes after a latte and a Red Bull. This was probably in the number one spot last year but has dropped down to number 3. I only like it when it's served in a glass, which has reduced my consumption. I don't know if that's placebo or real." },
  ] },
  { id: "hobbies", shape: "wide trio", picks: [
    { title: "Clash Royale", image: "/2026-wrapped/img/clash-royale.jpg", link: "https://apps.apple.com/gb/app/clash-royale/id1053012308", note: "This made a surprising comeback this year which I wasn't expecting. Somehow the game still has the charm regardless of what people say. I've felt addicted to it the past couple of days so I'll probably take a break again." },
    { title: "Audiobooks", image: "/2026-wrapped/img/audiobooks.jpg", note: "Also unexpected but I re-listened to the Harry Potter full-cast audiobooks along with a few other biographies and fiction. I think the cheat code is to listen to the easiest books you can." },
    { title: "Singing", image: "/2026-wrapped/img/singing.jpg", note: "Usually this occupies the top spot. I did get a classical singing coach this year but I didn't practise / sing / or record as much as I usually did in the past couple of years." },
  ] },
];

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};

for (const { id, shape, picks } of LISTS) {
  const chip = el("a", "", id);
  chip.href = "#" + id.replaceAll(" ", "-");
  document.getElementById("jump").append(chip);

  const section = el("section");
  section.id = id.replaceAll(" ", "-");
  const list = el("ol", "top3 " + shape);
  picks.forEach((pick, i) => {
    const words = [el("div", "show-title", pick.title), el("div", "show-meta", pick.note)];
    const box = el(pick.link ? "a" : "div", "pick");
    if (pick.link) { box.href = pick.link; box.target = "_blank"; box.rel = "noopener"; }
    const item = el("li");
    const frame = el("div", "show-poster");
    if (pick.video) {
      const v = el("video");
      Object.assign(v, { src: pick.video, poster: pick.image, playsInline: true, preload: "none" });
      v.setAttribute("aria-label", pick.title);
      const play = el("button", "play");
      play.type = "button";
      play.setAttribute("aria-label", "Play " + pick.title);
      play.addEventListener("click", () => { play.remove(); v.controls = true; v.play().catch(() => {}); v.focus(); });
      v.addEventListener("play", () => document.querySelectorAll("video").forEach((o) => { if (o !== v) o.pause(); }));
      frame.append(v, play);
    } else {
      const img = el("img");
      Object.assign(img, { loading: "lazy", decoding: "async", alt: "", src: pick.image });
      frame.append(img);
    }
    frame.append(el("span", "show-rank", i + 1));
    box.append(frame, ...words);
    item.append(box);
    list.append(item);
  });
  section.append(el("h2", "", `top ${picks.length} ${id}`), list);
  document.getElementById("lists").append(section);
}
