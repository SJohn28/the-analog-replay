export const newsReviewedOn = "2026-12-07";

export type NewsCategory = "Tours" | "Releases" | "Screen & Stage" | "Remembering";
export type NewsItem = {
  id: string;
  artist: string;
  category: NewsCategory;
  announcedOn: string;
  dateLabel?: string;
  title: string;
  summary: string;
  spotifyAlbumId?: string;
  musicSections?: { id: string; title: string; note: string; tracks: { artist: string; song: string }[] }[];
  setlist?: { song: string; performer: string }[];
  setlistNote?: string;
  setlistHeading?: string;
  references?: { name: string; url: string }[];
  tourDates?: { date: string; dateLabel?: string; city: string; venue: string }[];
  tourUrl?: string;
  tourHeading?: string;
  tourCheckedOn?: string;
  photo?: { src: string; width: number; height: number; alt: string; caption: string; credit?: string; url?: string; license?: string; licenseUrl?: string };
  companionPhoto?: NonNullable<NewsItem["photo"]>;
  additionalPhotos?: NonNullable<NewsItem["photo"]>[];
  source: { name: string; url: string };
};

// Original editorial summaries. Dates refer to the linked announcement,
// not the date of the performance or release. Keep newest announcements first.
export const news: NewsItem[] = [
{
  "id": "megadeth-boot-camp-2027",
  "artist": "Megadeth",
  "category": "Tours",
  "announcedOn": "2026-12-28",
  "dateLabel": "Reported",
  "title": "Megadeth bring Boot Camp back for two days at Rock Lititz",
  "summary": "Megadeth will hold Boot Camp on February 4–5, 2027, at Mickey’s Black Box on the Rock Lititz campus in Lititz, Pennsylvania. Eddie Trunk will host both days of the fan event.\n\nDave Mustaine, Teemu Mäntysaari, James LoMenzo and Dirk Verbeuren are scheduled to take part in clinics, interviews and a full-band question-and-answer session. The package also includes an individual photo with the band.\n\nThursday’s schedule pairs a guitar clinic with Mustaine and Mäntysaari and a rhythm-section clinic with Verbeuren and LoMenzo. An acoustic performance closes the first night.\n\nFriday includes a band-history discussion with Trunk, fan questions and an electric concert. Megadeth say the closing performance will introduce the new stage and production being prepared for their farewell tour.\n\nPasses and the current schedule are available through the band’s official Boot Camp page. Fans should review the package details there before booking travel. The event follows the first Megadeth Boot Camp, held in 2017.",
  "photo": {
    "src": "/images/news/megadeth-wacken-2017.jpg",
    "width": 1400,
    "height": 931,
    "alt": "Megadeth at Wacken Open Air on August 4, 2017.",
    "caption": "Megadeth at Wacken Open Air, August 4, 2017. Archive photograph of the lineup of that period, not the 2027 Boot Camp lineup. Resized for display.",
    "credit": "Markus Felix / PushingPixels",
    "url": "https://commons.wikimedia.org/wiki/File:20170804_Wacken_Wacken_Open_Air_Megadeth_0073.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "source": {
    "name": "Megadeth · Official Boot Camp schedule and passes",
    "url": "https://www.megadeth.com/pages/boot-camp"
  },
  "tourDates": [
    {
      "date": "2027-02-04",
      "city": "Lititz, PA",
      "venue": "Mickey’s Black Box, Rock Lititz · Clinics and acoustic performance"
    },
    {
      "date": "2027-02-05",
      "city": "Lititz, PA",
      "venue": "Mickey’s Black Box, Rock Lititz · Q&A and electric performance"
    }
  ],
  "tourCheckedOn": "2026-12-29",
  "tourUrl": "https://www.megadeth.com/pages/boot-camp",
  "tourHeading": "Boot Camp schedule"
},
{
  "id": "norbert-putnam-remembering-2026",
  "artist": "Norbert Putnam",
  "category": "Remembering",
  "announcedOn": "2026-12-24",
  "dateLabel": "Death announced",
  "title": "Remembering Norbert Putnam, the bassist and producer behind decades of hit records",
  "summary": "Norbert Putnam, the session bassist and record producer whose work connected Muscle Shoals, Nashville and some of the biggest records of the 1970s, has died at 84. The Country Music Hall of Fame and Museum announced his death December 24. The announcement did not provide a cause of death.\n\nPutnam played in the original Muscle Shoals rhythm section alongside keyboardist David Briggs and drummer Jerry Carrigan. He later moved to Nashville, becoming a regular presence in recording studios and a favored bassist for Elvis Presley.\n\nHe played on more than 120 Presley recordings. That work was largely in the studio: Putnam was not a member of Presley’s touring band during the singer’s lifetime. His other session credits included Willie Nelson, Waylon Jennings and Dolly Parton.\n\nPutnam also built a second career as a producer. He produced Jimmy Buffett’s “Margaritaville” and worked on Dan Fogelberg’s Home Free and Nether Lands. His production work with Joan Baez was another part of a career that crossed rock, folk, country and pop.\n\nHis legacy reaches beyond the artists whose names appeared on record covers. As both a bassist and producer, Putnam helped shape recordings that became central to those artists’ careers, moving from the studio rhythm section to overseeing the sessions themselves.",
  "photo": {
    "src": "/images/news/norbert-putnam-2014.png",
    "width": 1780,
    "height": 2440,
    "alt": "Norbert Putnam wearing glasses and a dark jacket",
    "caption": "Norbert Putnam in January 2014. Archive portrait; image unchanged.",
    "credit": "Composermusic",
    "url": "https://commons.wikimedia.org/wiki/File:Norbert_Putnam.png",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "source": {
    "name": "Rolling Stone · Museum announcement and career remembrance",
    "url": "https://au.rollingstone.com/music/music-news/norbert-putnam-bassist-muscle-shoals-elvis-presley-dead-obit"
  },
  "references": [
    {
      "name": "Guitar World · Session work and production credits",
      "url": "https://www.guitarworld.com/artists/bassists/norbert-putnam-elvis-presley-session-bassist-dies"
    },
    {
      "name": "Variety via Yahoo · Recording career and Dan Fogelberg",
      "url": "https://malaysia.news.yahoo.com/norbert-putnam-bassist-elvis-presley-210451014.html"
    }
  ]
},
{
  "id": "ann-wilson-in-my-voice-free-youtube-2026",
  "artist": "Ann Wilson",
  "category": "Screen & Stage",
  "announcedOn": "2026-12-21",
  "title": "Ann Wilson’s In My Voice documentary is now free to watch on YouTube",
  "summary": "Ann Wilson has made her documentary In My Voice available to watch free on her official YouTube channel. The complete film was uploaded December 21, 2026, following its earlier release on paid digital platforms.\n\nDirected by Barbara Hall, the 77-minute film follows Wilson from her childhood through her career as the lead singer of Heart. Wilson tells her own story alongside interviews with family, friends, bandmates and other musicians.\n\nThe documentary uses home movies, photographs, journals and previously unseen footage from Wilson’s personal archive. Interviewees include Paul Stanley, Jerry Cantrell and Chappell Roan.\n\nIn My Voice premiered in Seattle in May before arriving on Amazon and Apple in November. The new YouTube upload gives fans another way to see the film without renting or buying it. Wilson’s official documentary page now links to the free stream alongside the paid options.\n\nWatch the complete documentary through the official YouTube link below.",
  "photo": {
    "src": "/images/news/ann-wilson-walk-of-fame-2012.jpg",
    "width": 631,
    "height": 794,
    "alt": "Ann Wilson at Heart’s Hollywood Walk of Fame ceremony",
    "caption": "Ann Wilson at Heart’s Hollywood Walk of Fame ceremony on September 25, 2012. Archive photograph.",
    "credit": "Angela George",
    "url": "https://commons.wikimedia.org/wiki/File:AnnWilsonHWOFSept2012.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "source": {
    "name": "Ann Wilson · Watch the complete documentary free on YouTube",
    "url": "https://www.youtube.com/watch?v=g7LxVeUV4Hg"
  },
  "references": [
    {
      "name": "Ann Wilson · Official documentary page",
      "url": "https://annwilson.com/pages/in-my-voice"
    },
    {
      "name": "Classic Rock · December 22 free-streaming report",
      "url": "https://www.loudersound.com/bands-artists/ann-wilson-in-my-voice-documentary-youtube"
    }
  ]
},
{
  "id": "joe-cocker-12-years-remembering-2026",
  "artist": "Joe Cocker",
  "category": "Remembering",
  "announcedOn": "2026-12-22",
  "dateLabel": "Remembering",
  "title": "Remembering Joe Cocker, twelve years after his death",
  "summary": "Joe Cocker died on December 22, 2014, at age 70 after a battle with lung cancer. Today marks twelve years since his death.\n\nBorn John Robert Cocker in Sheffield, England, on May 20, 1944, he built his early career singing in local clubs before reaching a wider audience with his 1968 recording of The Beatles’ “With a Little Help from My Friends.” His performance of the song at Woodstock in August 1969 became one of the festival’s best-known moments.\n\nIn 1970, Cocker toured with the large ensemble assembled by Leon Russell for Mad Dogs & Englishmen. The tour produced a live album and concert film, documenting performances of songs including “The Letter.”\n\nHis later recordings included “You Are So Beautiful” and “Up Where We Belong,” his duet with Jennifer Warnes from the 1982 film An Officer and a Gentleman. The duet earned the singers the 1983 Grammy for Best Pop Performance by a Duo or Group with Vocal.\n\nCocker received an OBE in 2007 for his contribution to music. He was inducted into the Rock & Roll Hall of Fame in 2025, with Bryan Adams delivering the induction speech and an ensemble of musicians performing a tribute.\n\nFrom “Feelin’ Alright” to “With a Little Help from My Friends,” his recordings remain a record of a career built largely on interpreting songs written by others.",
  "photo": {
    "src": "/images/news/joe-cocker-remembrance-2026.png",
    "width": 1122,
    "height": 1402,
    "alt": "Joe Cocker remembrance graphic with The Analog Replay logo and December 22, 2014 date",
    "caption": "Remembrance graphic supplied by Scott Johnson and updated with The Analog Replay logo. Archive photograph; photographer and original quote source not identified."
  },
  "source": {
    "name": "ITV News · Sony Music’s December 22, 2014 statement",
    "url": "https://www.itv.com/news/update/2014-12-22/official-statement-on-joe-cockers-passing/"
  },
  "references": [
    {
      "name": "Recording Academy · Career and Grammy remembrance",
      "url": "https://www.grammy.com/news/joe-cocker-dies/"
    },
    {
      "name": "Rock & Roll Hall of Fame · Joe Cocker",
      "url": "https://rockhall.com/inductees/joe-cocker/"
    },
    {
      "name": "AllMusic · Career biography",
      "url": "https://www.allmusic.com/artist/joe-cocker-mn0000149515/biography"
    }
  ]
},
{
  "id": "steve-winwood-january-shows-2027",
  "artist": "Steve Winwood",
  "category": "Tours",
  "announcedOn": "2026-12-21",
  "dateLabel": "Reported",
  "title": "Steve Winwood sets two January California concerts, with John Waite joining in Lincoln",
  "summary": "Steve Winwood has scheduled two California concerts for January 2027, his first announced shows of the new year. The dates were reported December 21 and are listed by Ticketmaster.\n\nHe will perform at Yaamava Theater in Highland on Wednesday, January 20, beginning at 8 p.m. His second concert is Saturday, January 23, at The Venue at Thunder Valley Casino Resort in Lincoln, with a 7:30 p.m. start. Both times are Pacific.\n\nJohn Waite is the special guest for the Lincoln concert. The Highland listing names Winwood alone. Tickets are available through the linked listings.\n\nWinwood first became known with the Spencer Davis Group before joining Traffic and Blind Faith. His solo career began with his self-titled 1977 album. His recordings include “Gimme Some Lovin’,” “Dear Mr. Fantasy,” “Can’t Find My Way Home,” “While You See a Chance,” “Higher Love” and “Roll With It.”\n\nThe January bookings follow his September 2026 concerts. A longer 2027 tour itinerary has not been announced as part of this update.",
  "photo": {
    "src": "/images/news/steve-winwood-2009.jpg",
    "width": 3456,
    "height": 2304,
    "alt": "Steve Winwood singing and playing keyboards at Cropredy Festival",
    "caption": "Steve Winwood at Cropredy Festival, August 13, 2009. Archive photograph; image unchanged.",
    "credit": "Brian Marks",
    "url": "https://commons.wikimedia.org/wiki/File:Steve-Winwood2.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "tourDates": [
    {
      "date": "2027-01-20",
      "city": "Highland, CA",
      "venue": "Yaamava Theater · 8 p.m. Pacific"
    },
    {
      "date": "2027-01-23",
      "city": "Lincoln, CA",
      "venue": "The Venue at Thunder Valley Casino Resort · 7:30 p.m. Pacific · Special guest John Waite"
    }
  ],
  "tourCheckedOn": "2026-12-22",
  "tourUrl": "https://www.ticketmaster.com/artist/736476?global=true&tt_scene=anchor_view",
  "source": {
    "name": "Ultimate Classic Rock · December 21 reporting",
    "url": "https://ultimateclassicrock.com/steve-winwood-first-2027-shows/"
  },
  "references": [
    {
      "name": "Ticketmaster · Dates, show times and lineup",
      "url": "https://www.ticketmaster.com/artist/736476?global=true&tt_scene=anchor_view"
    }
  ]
},
{
  "id": "frankie-valli-remembering-2026",
  "artist": "Frankie Valli / The Four Seasons",
  "category": "Remembering",
  "announcedOn": "2026-12-20",
  "title": "Frankie Valli, Four Seasons frontman and Jersey Boys inspiration, dies at 92",
  "summary": "Frankie Valli, the lead singer of The Four Seasons whose recordings included “Sherry,” “Big Girls Don’t Cry” and “Walk Like a Man,” has died at 92. His family and The Four Seasons Organization announced his death on December 20.\n\nThe announcement followed his hospitalization in Los Angeles earlier in December. The family did not provide a cause of death. Valli had canceled the remaining dates of his 2026 farewell tour in May to concentrate on his health.\n\nThe Four Seasons became one of the most successful American vocal groups of the 1960s. Valli’s falsetto was central to their sound, while his solo career brought recordings including “Can’t Take My Eyes Off You.” The group returned to the charts in the 1970s with “Who Loves You” and “December, 1963 (Oh, What a Night).”\n\nThe Four Seasons were inducted into the Rock & Roll Hall of Fame in 1990. Their rise from New Jersey to international success later became the subject of Jersey Boys, which opened on Broadway in 2005.\n\nValli continued performing for decades, launching The Last Encores farewell tour in 2023.",
  "photo": {
    "src": "/images/news/frankie-valli-2025.jpg",
    "width": 3000,
    "height": 4000,
    "alt": "Frankie Valli performing onstage at Westbury Music Fair",
    "caption": "Frankie Valli at Westbury Music Fair, August 23, 2025. Archive photograph; image unchanged.",
    "credit": "Beethoven1083",
    "url": "https://commons.wikimedia.org/wiki/File:FrankieValliWestbury2025.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "source": {
    "name": "NBC Los Angeles / Associated Press · Family announcement and career history",
    "url": "https://www.nbclosangeles.com/news/local/four-seasons-singer-frankie-valli-dies/3985004/"
  },
  "references": [
    {
      "name": "Associated Press · Frankie Valli remembrance",
      "url": "https://apnews.com/article/244894932d3d7a257e99e58f7b7415e8"
    }
  ]
},
{
  "id": "rush-sphere-production-update-2026",
  "artist": "Rush",
  "category": "Screen & Stage",
  "announcedOn": "2026-12-20",
  "dateLabel": "Reported",
  "title": "Geddy Lee says 18 companies are creating visuals for Rush’s Sphere shows",
  "summary": "Rush are working with 18 companies around the world on visuals for their 2027 residency at Sphere in Las Vegas, according to Geddy Lee. The singer and bassist discussed the production in a CBC News interview reported by Ultimate Classic Rock on December 20.\n\nLee said preparations involve meetings almost every day as the band adapts its presentation to Sphere’s wraparound screen. Rush have long used animation, lighting and filmed material in concert, and the residency requires the team to rethink that material for a much larger display.\n\nThe update concerns production work rather than a new set of concert dates. Rush’s Elevate From The Norm residency is scheduled to run from May 21 through July 3, 2027. Lee, guitarist Alex Lifeson and drummer Anika Nilles took part in the interview.\n\nLee also addressed the possibility of releasing a live album from the band’s return to touring. He said no decision had been made and that the group wanted to play the concerts first.\n\nThe production comments offer a closer look at preparations for the residency, following the band’s earlier announcements of the Las Vegas engagement and additional dates.",
  "photo": {
    "src": "/images/news/rush-sphere-2027.jpeg",
    "width": 631,
    "height": 721,
    "alt": "Original Rush Elevate From The Norm Sphere Las Vegas announcement graphic",
    "caption": "Original announcement graphic supplied by Scott Johnson. It lists the first five May shows; the residency has since expanded. This is not a preview of the new screen visuals."
  },
  "source": {
    "name": "Ultimate Classic Rock · December 20 production update",
    "url": "https://ultimateclassicrock.com/rush-sphere-visuals/"
  },
  "references": [
    {
      "name": "Loudwire · Geddy Lee’s CBC interview comments",
      "url": "https://loudwire.com/geddy-lee-companies-huge-production-rush-2027-sphere-shows/"
    }
  ]
},
{
  "id": "michael-stipe-charge-preview-2026",
  "artist": "Michael Stipe",
  "category": "Releases",
  "announcedOn": "2026-12-18",
  "title": "Michael Stipe previews “I’m The Charge” and revises New Year’s Eve release plans",
  "summary": "Michael Stipe has shared a preview of “I’m The Charge” as work continues on his debut solo album. His updated official website features footage of the former R.E.M. singer recording vocals at Electric Lady Studios in New York. R.E.M.HQ announced the site’s launch on December 18.\n\nStipe says he is adding material and working with several producers and guest musicians. He also says new music will no longer arrive on New Year’s Eve, revising the plan he had discussed in recent interviews. The preview is an excerpt, rather than a full single release.\n\nThe website credits Electric Lady engineer Dani Perez on another snippet of the song. Stipe describes the site as a central place to share news directly with listeners, alongside his existing social accounts.\n\nHe had previously discussed a May 2027 album release. The new update does not announce a replacement date for the single or confirm a final album schedule.\n\nStipe’s earlier solo releases include “Your Capricious Soul” in 2019 and “Drive to the Ocean” in 2020. The forthcoming record will be his first full-length solo album.",
  "photo": {
    "src": "/images/news/michael-stipe-bilbao-2008.jpg",
    "width": 2008,
    "height": 1279,
    "alt": "Michael Stipe singing into a microphone during an R.E.M. concert",
    "caption": "Michael Stipe performing with R.E.M. at Bilbao BBK Live, Spain, July 5, 2008. Archive photograph; image unchanged.",
    "credit": "Alberto Cabello",
    "url": "https://commons.wikimedia.org/wiki/File:Michael_Stipe_with_R.E.M.,_2008A.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "R.E.M.HQ · Michael’s December 18 website announcement",
    "url": "https://remhq.com/news/michael-launches-website/"
  },
  "references": [
    {
      "name": "Michael Stipe · Official website and studio previews",
      "url": "https://michaelstipe.com/"
    },
    {
      "name": "NME · Song preview and revised release plans",
      "url": "https://www.nme.com/news/music/michael-stipe-previews-new-song-im-the-charge-as-r-e-m-icon-launches-website-for-debut-solo-album-3979246"
    }
  ]
},
{
  "id": "pat-vegas-remembering-2026",
  "artist": "Pat Vegas / Redbone",
  "category": "Remembering",
  "announcedOn": "2026-12-18",
  "title": "Pat Vegas, Redbone co-founder and bassist, dies at 85",
  "summary": "Pat Vegas, the bassist, vocalist and co-founder of Redbone, died December 17 at age 85. The Native American Music Awards & Association announced his passing in a December 18 remembrance. Fellow founding member Pete DePoe also confirmed the news in a tribute.\n\nVegas and his brother, guitarist Lolly Vegas, formed Redbone with Tony Bellamy and DePoe in 1969. Pat brought Yaqui, Shoshone and Mexican-American heritage to a group that made Indigenous identity a visible part of its recordings and performances.\n\nRedbone’s biggest U.S. hit, “Come and Get Your Love,” reached No. 5 on the Billboard Hot 100 in 1974. Their catalog also includes “The Witch Queen of New Orleans,” “Maggie” and “We Were All Wounded at Wounded Knee.”\n\nBefore Redbone, the Vegas brothers worked together in the Los Angeles music scene, recording as Pat & Lolly Vegas and The Avantis. Redbone later brought its mixture of rock, funk and R&B to a national audience through records and television appearances, including The Midnight Special.\n\n“Come and Get Your Love” reached another generation through its appearance in the 2014 film Guardians of the Galaxy. Vegas also appeared in the 2017 documentary Rumble: The Indians Who Rocked the World, which examined Indigenous musicians’ contributions to popular music.",
  "photo": {
    "src": "/images/news/pat-vegas-2018.jpg",
    "width": 3200,
    "height": 2400,
    "alt": "Redbone co-founder Pat Vegas at a Los Angeles City Hall event",
    "caption": "Pat Vegas at Los Angeles City Hall, September 10, 2018, during a preview of the city’s first Indigenous Peoples Day. Archive photograph; image unchanged.",
    "credit": "Luke Harold",
    "url": "https://commons.wikimedia.org/wiki/File:Pat_Vegas_at_L.A._prepares_for_its_first_Indigenous_Peoples_Day.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "source": {
    "name": "Native American Music Awards · December 18 remembrance",
    "url": "https://www.indigenousnetwork.org/post/native-american-music-awards-mourns-the-passing-of-pat-vegas-of-redbone"
  },
  "references": [
    {
      "name": "ICT · Obituary and career history",
      "url": "https://ictnews.org/obituaries/pat-vegas-of-redbone-dies-at-85/"
    }
  ]
},
{
  "id": "scorpions-wind-change-us-film-2027",
  "artist": "Scorpions",
  "category": "Screen & Stage",
  "announcedOn": "2026-12-17",
  "title": "Scorpions’ Wind of Change biopic sets March 5 U.S. theatrical opening",
  "summary": "Wind of Change, the feature film about Scorpions, will open in U.S. theaters on March 5, 2027. The band confirmed the date and shared a new teaser on December 17. Roadside Attractions is handling the North American theatrical release.\n\nDirected by Alex Ranarivelo, the film dramatizes the band’s career and its efforts to take its music across the divisions of the Cold War. It is a biographical drama with actors portraying the musicians.\n\nAlexander Dreymon plays guitarist Rudolf Schenker, Ludwig Trepte plays singer Klaus Meine, and Ed Speleers portrays guitarist Matthias Jabs. Luke Brandon Field plays drummer Herman Rarebell. Dominic West appears as manager Doc McGhee, while David Kross plays Andrej, an imprisoned friend living on the other side of the Berlin Wall.\n\nThe story centers on the lineup that helped establish Scorpions internationally. The soundtrack includes “Rock You Like a Hurricane” and “Still Loving You,” alongside “Wind of Change,” the song that gives the film its title.\n\nThe U.S. opening follows the film’s planned January 2027 theatrical release in Germany. Fans can watch the U.S. teaser through the band’s official announcement.",
  "photo": {
    "src": "/images/news/scorpions-barcelona-2015.jpg",
    "width": 934,
    "height": 494,
    "alt": "Scorpions performing together on a red-lit concert stage",
    "caption": "Scorpions at Rock Fest Barcelona, July 23, 2015. Archive photograph of the band, not a scene from the film; image unchanged.",
    "credit": "dr_zoidberg",
    "url": "https://commons.wikimedia.org/wiki/File:Scorpions_2015.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "source": {
    "name": "Scorpions · Official December 17 announcement and teaser",
    "url": "https://www.the-scorpions.com/wind-of-change-official-teaser-in-u-s-theaters-march-5th/"
  },
  "references": [
    {
      "name": "Blabbermouth · U.S. distributor and release details",
      "url": "https://blabbermouth.net/news/scorpions-biopic-wind-of-change-gets-march-5-2027-u-s-theatrical-release-date-official-teaser-trailer-available"
    }
  ]
},
{
  "id": "joan-jett-vegas-june-2027",
  "artist": "Joan Jett & the Blackhearts",
  "category": "Tours",
  "announcedOn": "2026-12-14",
  "title": "Joan Jett and the Blackhearts return to Las Vegas for five June shows",
  "summary": "Joan Jett and the Blackhearts will return to House of Blues Las Vegas at Mandalay Bay for five concerts in June 2027. Announced December 14, the residency is scheduled for June 11, 12, 16, 18 and 19.\n\nThe venue lists an 8:30 p.m. start for every show. Doors open at 7:30 p.m., and admission is restricted to guests 18 and older with valid photo identification.\n\nGeneral ticket sales begin December 18, 2026, at 10 a.m. Pacific, or 1 p.m. Eastern. Tickets are available through the venue and Ticketmaster. Citi and artist presales preceded the public sale.\n\nThe new engagement follows the band’s earlier House of Blues residencies in June 2025 and February 2026. The five dates continue a series of Las Vegas appearances by Jett and her longtime band.\n\nJett first became known with The Runaways before establishing her solo career and The Blackhearts. Joan Jett and the Blackhearts were inducted into the Rock & Roll Hall of Fame in 2015. Their catalog includes “I Love Rock ’n Roll,” “I Hate Myself for Loving You” and “Crimson and Clover.”",
  "photo": {
    "src": "/images/news/joan-jett-2010.jpg",
    "width": 1632,
    "height": 1224,
    "alt": "Joan Jett singing and playing guitar on stage",
    "caption": "Joan Jett at the Sonoma-Marin Fairgrounds in Petaluma, California, June 25, 2010. Archive photograph.",
    "credit": "Curtis Guy Stankalis",
    "url": "https://commons.wikimedia.org/wiki/File:Joan_Jett.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
  },
  "tourDates": [
    {
      "date": "2027-06-11",
      "city": "Las Vegas, NV",
      "venue": "House of Blues at Mandalay Bay · Show: 8:30 p.m."
    },
    {
      "date": "2027-06-12",
      "city": "Las Vegas, NV",
      "venue": "House of Blues at Mandalay Bay · Show: 8:30 p.m."
    },
    {
      "date": "2027-06-16",
      "city": "Las Vegas, NV",
      "venue": "House of Blues at Mandalay Bay · Show: 8:30 p.m."
    },
    {
      "date": "2027-06-18",
      "city": "Las Vegas, NV",
      "venue": "House of Blues at Mandalay Bay · Show: 8:30 p.m."
    },
    {
      "date": "2027-06-19",
      "city": "Las Vegas, NV",
      "venue": "House of Blues at Mandalay Bay · Show: 8:30 p.m."
    }
  ],
  "tourHeading": "June 2027 Las Vegas dates",
  "tourCheckedOn": "2026-12-18",
  "tourUrl": "https://mandalaybay.mgmresorts.com/en/entertainment/joan-jett.html",
  "source": {
    "name": "Mandalay Bay · Official dates and show times",
    "url": "https://mandalaybay.mgmresorts.com/en/entertainment/joan-jett.html"
  },
  "references": [
    {
      "name": "FOX5 Las Vegas · December 14 announcement and ticket sales",
      "url": "https://www.fox5vegas.com/2026/12/14/joan-jett-blackhearts-return-house-blues-las-vegas/"
    },
    {
      "name": "Visit Las Vegas · Doors, show time and age requirement",
      "url": "https://www.visitlasvegas.com/event/joan-jett-%26-the-blackhearts/tm_1avjz_bgkntvjvy/"
    },
    {
      "name": "Consequence · Previous residency dates",
      "url": "https://concerts.consequence.net/articles/joan-jett-and-the-blackhearts-2027-las-vegas-residency"
    }
  ]
},
{
  "id": "this-day-rock-history-december-17",
  "artist": "This Day in Rock History",
  "category": "Releases",
  "announcedOn": "2026-12-17",
  "title": "This Day in Rock History: December 17",
  "summary": "December 17 marks the birthdays of two familiar voices in classic rock: Paul Rodgers, born in 1949, and R.E.M. bassist and vocalist Mike Mills, born in 1958. Rodgers turns 77 today, while Mills turns 68.\n\nOn December 17, 1963, Washington, D.C., disc jockey Carroll James played The Beatles’ “I Want to Hold Your Hand” on WWDC. Teenager Marsha Albert had asked the station to play the group after seeing a television report about them. The broadcast helped build demand ahead of the single’s U.S. release on December 26.\n\nDecember 1962 also brought Bob Dylan’s first visit to Britain, where he became involved with London’s folk scene and worked on the BBC play Madhouse on Castle Street. Accounts differ on his exact arrival date, with December 17 and 18 both cited.",
  "photo": {
    "src": "/images/news/beatles-press-conference-1965.jpg",
    "width": 585,
    "height": 418,
    "alt": "The Beatles seated at a press conference in 1965",
    "caption": "The Beatles in Minnesota, August 21, 1965. Archive image, not the December 1963 WWDC broadcast. Commons version previously cropped and color-corrected.",
    "credit": "Minnesota Historical Society",
    "url": "https://commons.wikimedia.org/wiki/File:Beatles_press_conference_1965.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "source": {
    "name": "Ohio State Origins · I Want to Hold Your Hand history",
    "url": "https://origins.osu.edu/read/i-want-hold-your-hand"
  },
  "references": [
    {
      "name": "Associated Press · December 17 birthdays",
      "url": "https://apnews.com/article/337c915a7f0da189d957a9c19c0ea155"
    },
    {
      "name": "Princeton Alumni Weekly · Carroll James and the Beatles broadcast",
      "url": "https://paw.princeton.edu/article/how-cj-dj-gave-beatles-their-big-break-america"
    },
    {
      "name": "Tudor Jones · Bob Dylan and the British Sixties",
      "url": "https://www.perlego.com/book/1595794/bob-dylan-and-the-british-sixties-a-cultural-history-pdf"
    }
  ]
},
{
  "id": "billy-joel-fau-appearance-2026",
  "artist": "Billy Joel",
  "category": "Screen & Stage",
  "announcedOn": "2026-12-15",
  "dateLabel": "Reported",
  "title": "Billy Joel performs classics during rare Florida Atlantic University appearance",
  "summary": "Billy Joel returned to the piano during a student event at Florida Atlantic University in Boca Raton on December 14, 2026. Billed as An Evening of Questions & Answers…And a Little Music, the gathering combined a career discussion with song excerpts.\n\nSiriusXM host Lou Simon moderated the event for currently enrolled FAU students. Joel played portions of “Uptown Girl,” “Just the Way You Are,” “Scenes from an Italian Restaurant,” “The Stranger” and “Movin’ Out (Anthony’s Song).”\n\nHe also accompanied a student singing “Vienna” from the audience, then closed with a shortened performance of “New York State of Mind.” Reports and performance clips are linked below.\n\nThe university appearance was Joel’s first formally scheduled event since he canceled his concert dates in 2025 after announcing a diagnosis of normal pressure hydrocephalus. He had already made a surprise two-song appearance with the Turnstiles tribute band in Wellington, Florida, in January 2026.\n\nThe FAU event marked a limited return to performing in front of an audience. It did not include an announcement of a new concert tour.",
  "photo": {
    "src": "/images/news/billy-joel-2016.jpg",
    "width": 2050,
    "height": 1539,
    "alt": "Billy Joel performing at the piano at Madison Square Garden",
    "caption": "Billy Joel at Madison Square Garden, April 15, 2016. Archive photograph, not the December 2026 FAU event.",
    "credit": "slgckgc",
    "url": "https://commons.wikimedia.org/wiki/File:BillyJoel2016MSG.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "JamBase · FAU appearance and performance videos",
    "url": "https://www.jambase.com/article/billy-joel-fau-performance-videos"
  },
  "references": [
    {
      "name": "Rolling Stone · Rare Florida performance",
      "url": "https://au.rollingstone.com/music/music-news/billy-joel-rare-performance-florida-atlantic-university-104440/"
    },
    {
      "name": "Entertainment Tonight · Video report",
      "url": "https://www.youtube.com/watch?v=6nyiY0UKFfo"
    }
  ]
},
{
  "id": "judas-priest-us-spring-tour-2027",
  "artist": "Judas Priest",
  "category": "Tours",
  "announcedOn": "2026-12-15",
  "title": "Judas Priest announce 18-date U.S. tour with In This Moment",
  "summary": "Judas Priest announced an 18-date U.S. headline tour on December 15, 2026. The Only The Strong Survive run opens April 29, 2027, at Boston’s MGM Music Hall at Fenway and ends May 30 at Fontainebleau Las Vegas.\n\nIn This Moment will support most shows. The announced exceptions are April 30 in Atlantic City, May 8 in Cherokee and May 28 in Reno. The complete headline schedule below identifies which concerts include the support band.\n\nJudas Priest also have festival appearances scheduled at Welcome to Rockville in Daytona Beach on May 7 and Boardwalk Rock in Ocean City on May 16. Those are separate from the 18 headline concerts.\n\nTicketmaster lists presales beginning December 16. Sale times and access requirements vary by event; follow the individual ticket listings for current details.",
  "photo": {
    "src": "/images/news/rob-halford-2018.jpg",
    "width": 1333,
    "height": 2011,
    "alt": "Rob Halford singing during a Judas Priest concert",
    "caption": "Rob Halford at The Warfield in San Francisco, April 19, 2018. Archive photograph; Commons cropped version.",
    "credit": "Aaron Rubin",
    "url": "https://commons.wikimedia.org/wiki/File:Rob_Halford_of_Judas_Priest.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "tourDates": [
    {
      "date": "2027-04-29",
      "city": "Boston, MA",
      "venue": "MGM Music Hall at Fenway · With In This Moment"
    },
    {
      "date": "2027-04-30",
      "city": "Atlantic City, NJ",
      "venue": "Ovation Hall · No In This Moment"
    },
    {
      "date": "2027-05-02",
      "city": "Uncasville, CT",
      "venue": "Mohegan Sun Arena · With In This Moment"
    },
    {
      "date": "2027-05-04",
      "city": "Youngstown, OH",
      "venue": "Covelli Centre · With In This Moment"
    },
    {
      "date": "2027-05-05",
      "city": "Johnstown, PA",
      "venue": "1st Summit Arena · With In This Moment"
    },
    {
      "date": "2027-05-08",
      "city": "Cherokee, NC",
      "venue": "Harrah’s Cherokee Casino Resort Event Center · No In This Moment"
    },
    {
      "date": "2027-05-10",
      "city": "Maryland Heights, MO",
      "venue": "Saint Louis Music Park · With In This Moment"
    },
    {
      "date": "2027-05-11",
      "city": "Cincinnati, OH",
      "venue": "PNC Pavilion · With In This Moment"
    },
    {
      "date": "2027-05-13",
      "city": "Indianapolis, IN",
      "venue": "Everwise Amphitheater at White River State Park · With In This Moment"
    },
    {
      "date": "2027-05-15",
      "city": "Charlotte, NC",
      "venue": "Truliant Amphitheater · With In This Moment"
    },
    {
      "date": "2027-05-18",
      "city": "Pikeville, KY",
      "venue": "Appalachian Wireless Arena · With In This Moment"
    },
    {
      "date": "2027-05-19",
      "city": "Saginaw, MI",
      "venue": "Dow Event Center · With In This Moment"
    },
    {
      "date": "2027-05-21",
      "city": "Toledo, OH",
      "venue": "Huntington Center · With In This Moment"
    },
    {
      "date": "2027-05-23",
      "city": "Moline, IL",
      "venue": "Vibrant Arena · With In This Moment"
    },
    {
      "date": "2027-05-25",
      "city": "Waukee, IA",
      "venue": "Vibrant Music Hall · With In This Moment"
    },
    {
      "date": "2027-05-27",
      "city": "West Valley City, UT",
      "venue": "Maverik Center · With In This Moment"
    },
    {
      "date": "2027-05-28",
      "city": "Reno, NV",
      "venue": "Reno Events Center · No In This Moment"
    },
    {
      "date": "2027-05-30",
      "city": "Las Vegas, NV",
      "venue": "Fontainebleau Las Vegas · With In This Moment"
    }
  ],
  "tourHeading": "2027 U.S. headline dates",
  "tourCheckedOn": "2026-12-16",
  "tourUrl": "https://www.ticketmaster.com/judas-priest-tickets/artist/807246",
  "source": {
    "name": "Pollstar · December 15 tour announcement",
    "url": "https://news.pollstar.com/2026/12/15/judas-priest-maps-out-2027-us-tour/"
  },
  "references": [
    {
      "name": "Ticketmaster · Dates, venues and ticket sales",
      "url": "https://www.ticketmaster.com/judas-priest-tickets/artist/807246"
    },
    {
      "name": "Blabbermouth · Tour and support details",
      "url": "https://blabbermouth.net/news/judas-priest-announces-spring-2027-u-s-tour-dates-with-in-this-moment"
    }
  ]
},
{
  "id": "richie-sambora-frontiers-album-2027",
  "artist": "Richie Sambora",
  "category": "Releases",
  "announcedOn": "2026-12-15",
  "title": "Richie Sambora signs with Frontiers as he records new solo music",
  "summary": "Richie Sambora has signed with Frontiers Music Srl and is working on new solo music with producer Bob Rock. The deal was announced December 15, 2026. An album title and exact release date have not been announced.\n\nThe former Bon Jovi guitarist is recording at Kitchen Table Studios, his home studio in Los Angeles. Musicians involved include Ray Parker Jr., drummer Abe Laboriel Jr., bassists James “Hutch” Hutchinson and Paul Bushnell, pianist Alan Chang, and keyboardists Adam Greenholtz and Zac Rae. Greenholtz is also engineering the sessions.\n\nSambora said he has been writing and recording extensively and described the material as personal and introspective. The project reunites him with Rock, whose earlier work with Bon Jovi includes New Jersey and Keep the Faith.\n\nSambora’s previous solo albums are Stranger in This Town (1991), Undiscovered Soul (1998) and Aftermath of the Lowdown (2012). A new solo album would be his first since the latter release.\n\nIn a separate December interview, Sambora discussed recording in the studio built into his kitchen and said Robby Krieger had contributed a guitar solo. Further release details are still to come.",
  "photo": {
    "src": "/images/news/richie-sambora-2009.jpg",
    "width": 1488,
    "height": 2245,
    "alt": "Richie Sambora posing at the Tribeca Film Festival",
    "caption": "Richie Sambora at the Tribeca Film Festival, April 29, 2009. Archive photograph.",
    "credit": "David Shankbone",
    "url": "https://commons.wikimedia.org/wiki/File:Richie_Sambora_at_the_2009_Tribeca_Film_Festival.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
  },
  "source": {
    "name": "Rock News · Frontiers signing and recording details",
    "url": "https://www.rocknews.co.uk/richie-sambora-frontiers-signing/"
  },
  "references": [
    {
      "name": "Consequence · New record deal and studio sessions",
      "url": "https://concerts.consequence.net/articles/richie-sambora-record-deal"
    },
    {
      "name": "MusicRadar · Home studio and Robby Krieger contribution",
      "url": "https://www.musicradar.com/artists/guitarists/when-we-would-work-at-capitol-records-i-would-put-a-shirt-and-tie-on-every-day-now-i-like-to-work-in-my-house-richie-sambora-extols-the-virtues-of-recording-an-album-in-his-kitchen"
    }
  ]
},
{
  "id": "lindsey-buckingham-secretly-canadian-2027",
  "artist": "Lindsey Buckingham",
  "category": "Releases",
  "announcedOn": "2026-12-10",
  "title": "Lindsey Buckingham signs with Secretly Canadian for 2027 solo album",
  "summary": "Lindsey Buckingham has signed with independent label Secretly Canadian, which will release his next solo album in 2027. The label announced the partnership December 10, 2026.\n\nThe record’s title, tracklist and exact release date have not been announced. Secretly Canadian says further details will follow in the new year.\n\nBuckingham said the partnership reflects his interest in taking creative risks and continuing to develop as an artist. Secretly Group co-founder Chris Swanson welcomed the guitarist, songwriter and producer to the label.\n\nThe announcement adds a new solo release to Buckingham’s work outside Fleetwood Mac, a career that now spans more than four decades. The label also highlighted his recent appearance in Grand Theft Auto VI, where he voices radio host “The Buck” alongside Michael McDonald on V-Rock. His 1984 solo song “Go Insane” is included on the station.\n\nFor now, the confirmed album news is the label partnership and the 2027 release window. No new tour dates or Fleetwood Mac reunion were announced as part of the signing.",
  "photo": {
    "src": "/images/news/lindsey-buckingham-2018.jpg",
    "width": 2834,
    "height": 3503,
    "alt": "Lindsey Buckingham singing and playing guitar onstage",
    "caption": "Lindsey Buckingham performing in 2018. Archive photograph; cropped version supplied through Wikimedia Commons.",
    "credit": "Raphael Pour-Hashemi",
    "url": "https://commons.wikimedia.org/wiki/File:Lindsey_Buckingham_(cropped).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "Secretly Canadian · Official December 10 announcement",
    "url": "https://secretlycanadian.com/lindsey-buckingham-signs-to-secretly-canadian/"
  },
  "references": [
    {
      "name": "NME · Label signing and 2027 album report",
      "url": "https://www.nme.com/news/music/lindsey-buckingham-signs-to-secretly-canadian-new-solo-album-in-2027-3978491"
    }
  ]
},
{
  "id": "jagger-springsteen-irving-plaza-2026",
  "artist": "Mick Jagger, Bruce Springsteen & Friends",
  "category": "Screen & Stage",
  "announcedOn": "2026-12-13",
  "dateLabel": "Reported",
  "title": "Mick Jagger and Bruce Springsteen join all-star Irving Plaza concert",
  "summary": "Mick Jagger and Bruce Springsteen performed “Beast of Burden” together at New York’s Irving Plaza on December 12, 2026. They were among the guests at a Smith & Watt Steakhouse concert led by producer and guitarist Andrew Watt and Red Hot Chili Peppers drummer Chad Smith.\n\nThe publicly ticketed show also featured Patti Smith, Michael Stipe, Trey Anastasio, Derek Trucks and Susan Tedeschi. Chanel Haynes and Charlotte Lawrence were among the singers who appeared during the evening.\n\nJagger performed “Gimme Shelter,” “Miss You,” “Beast of Burden” and “Sympathy for the Devil.” Haynes joined him on “Gimme Shelter,” while Springsteen took a verse of “Beast of Burden” and traded vocals with Jagger.\n\nStipe’s songs included Elvis Presley’s “Suspicious Minds,” U2’s “One” and R.E.M.’s “The One I Love.” Later, Patti Smith sang “Because the Night” with Springsteen, with Stipe also contributing vocals.\n\nSpringsteen followed with “Darkness on the Edge of Town,” “Born to Run,” “Dancing in the Dark” and “Tenth Avenue Freeze-Out.” Earlier performances included Anastasio singing Led Zeppelin’s “Good Times Bad Times” and joining Trucks and Tedeschi for the Allman Brothers Band’s “Whipping Post.”\n\nThe gathering brought together guest performers from several bands for a single club concert. Reports and audience footage are linked below; the photographs accompanying this article are archive images.",
  "photo": {
    "src": "/images/news/stones-jagger-2018.jpg",
    "width": 5738,
    "height": 3228,
    "alt": "Mick Jagger singing onstage in London",
    "caption": "Mick Jagger in London, May 22, 2018. Archive photograph, not the December 2026 Irving Plaza concert.",
    "credit": "Raph_PH",
    "url": "https://commons.wikimedia.org/wiki/File:Mick_Jagger_onstage_in_London,_22_May_2018_(40532922060).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "companionPhoto": {
    "src": "/images/news/springsteen-seattle-2023.jpg",
    "width": 4032,
    "height": 3024,
    "alt": "Bruce Springsteen performing in Seattle",
    "caption": "Bruce Springsteen performing in Seattle in February 2023. Archive photograph, not the Irving Plaza concert.",
    "credit": "Dharmabumstead",
    "url": "https://commons.wikimedia.org/wiki/File:Bruce_Springsteen_performs_in_Seattle,_27_February_2023.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "source": {
    "name": "Rolling Stone · Brian Hiatt’s concert report",
    "url": "https://au.rollingstone.com/music/music-features/jagger-springsteen-stipe-anastasio-irving-plaza-watt-smith-104366/"
  },
  "references": [
    {
      "name": "Pitchfork · Guest performers and songs",
      "url": "https://pitchfork.com/story/bruce-springsteen-mick-jagger-michael-stipe-and-patti-smith-play-nyc-show/"
    },
    {
      "name": "Watch · Audience footage of Beast of Burden",
      "url": "https://www.youtube.com/watch?v=7TLVYnJAvEk"
    }
  ]
},
{
  "id": "deen-castronovo-remembering-2026",
  "artist": "Deen Castronovo",
  "category": "Remembering",
  "announcedOn": "2026-12-13",
  "title": "Deen Castronovo, longtime Journey drummer and vocalist, dies at 62",
  "summary": "Deen Castronovo, the drummer and vocalist whose two periods with Journey spanned more than two decades, died December 12, 2026, at age 62. His family announced his death in a statement reported December 13 by Ultimate Classic Rock.\n\nScottsdale police told Arizona radio station KTAR that emergency crews responded to a medical emergency involving Castronovo at Scottsdale Stadium on Saturday night. He was taken to a hospital, where he was pronounced dead. Police reported no signs of foul play; an official cause of death had not been determined.\n\nCastronovo joined Journey in 1998, succeeding Steve Smith. He remained until 2015 and returned in 2021. Alongside his drumming, he sang lead and backing vocals, becoming a featured singer during the band’s concerts. His career also included work with Bad English, Hardline, Ozzy Osbourne and Steve Vai.\n\nHis death came three days after he announced that he was leaving Journey to focus on himself and his family. He had stepped away from the band’s November concerts for personal health matters. Neal Schon subsequently named Brian Tichy as Journey’s new drummer.\n\nThe family’s statement remembered Castronovo’s generosity, kindness and love for his family, friends and fans, and asked for privacy. No connection between his earlier health concerns and his death has been established in the cited reports.",
  "photo": {
    "src": "/images/news/deen-castronovo-user.jpeg",
    "width": 387,
    "height": 516,
    "alt": "Deen Castronovo on stage holding drumsticks",
    "caption": "Deen Castronovo. Image supplied by Scott Johnson."
  },
  "source": {
    "name": "KTAR · Scottsdale police confirm death",
    "url": "https://ktar.com/arizona-news/journey-drummer-deen-castronovo-dies"
  },
  "references": [
    {
      "name": "Ultimate Classic Rock · Family statement",
      "url": "https://ultimateclassicrock.com/deen-castronovo-journey-dead/"
    },
    {
      "name": "Earlier coverage · Castronovo announces departure",
      "url": "https://www.theanalogreplay.com/news/journey-deen-castronovo-departure-2026"
    },
    {
      "name": "Earlier coverage · Brian Tichy named Journey drummer",
      "url": "https://www.theanalogreplay.com/news/journey-brian-tichy-new-drummer-2026"
    }
  ]
},
{
  "id": "journey-brian-tichy-new-drummer-2026",
  "artist": "Journey",
  "category": "Tours",
  "announcedOn": "2026-12-10",
  "title": "Journey name Brian Tichy as new drummer following Deen Castronovo’s departure",
  "summary": "Brian Tichy is joining Journey as the band’s new drummer, replacing Deen Castronovo. Neal Schon revealed the appointment in a December 10, 2026, social-media comment, describing Tichy as an “amazing musician.”\n\nCastronovo announced his departure December 9 after stepping away from Journey’s November tour dates for personal health matters. Steve Toomey and Steve Murphy had helped the band finish its touring commitments. Tichy’s appointment establishes the replacement following that temporary coverage.\n\nTichy grew up in New Jersey and studied at Berklee College of Music in Boston. His career includes touring and recording work with Foreigner, Billy Idol, Whitesnake, Ozzy Osbourne, The Dead Daisies, Slash’s Snakepit, Glenn Hughes and Don Felder. Those credits span band memberships, touring assignments and recording sessions.\n\nHe played with Whitesnake from 2010 to 2013 and recorded Forevermore with the band. His Foreigner work includes several separate stints, while his years with Billy Idol also included songwriting. Remo’s artist biography identifies him as Idol’s writing partner from 2004 to 2009.\n\nTichy has worked beyond the drum kit as a guitarist, singer and songwriter. He fronted his own band BALL and formed Something Unto Nothing, also known as S.U.N., with Sass Jordan. He also founded Bonzo Bash, a series of tribute performances celebrating Led Zeppelin drummer John Bonham, and helped establish Randy Rhoads Remembered.\n\nJourney’s next scheduled concert is December 31 at The Chelsea at The Cosmopolitan in Las Vegas. Reports identify that show as Tichy’s likely debut; the appointment announcement does not separately confirm his first performance date.",
  "photo": {
    "src": "/images/news/brian-tichy-2006.jpg",
    "width": 1361,
    "height": 2048,
    "alt": "Brian Tichy playing drums during a Billy Idol concert",
    "caption": "Brian Tichy performing with Billy Idol on July 11, 2006. Archive photograph, not a Journey performance.",
    "credit": "Charles Jischke",
    "url": "https://commons.wikimedia.org/wiki/File:Brian-Tichy.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "source": {
    "name": "Ultimate Classic Rock · Neal Schon announces Journey’s new drummer",
    "url": "https://ultimateclassicrock.com/neal-schon-journey-new-drummer/"
  },
  "references": [
    {
      "name": "Remo · Brian Tichy career biography",
      "url": "https://remo.com/profile/brian-tichy"
    },
    {
      "name": "Modern Drummer · Brian Tichy performance and recording credits",
      "url": "https://www.moderndrummer.com/drummers/brian-tichy/"
    },
    {
      "name": "Neal Schon · Original Facebook statement and comments",
      "url": "https://www.facebook.com/NealSchonGuitar/posts/pfbid021Ndng3gmgXoV9VN62SZQeQSJVnryhpnnYhkv1V9pM9X6ghwXWPx44kfmFhBRfb4rl"
    }
  ]
},
{
  "id": "journey-deen-castronovo-departure-2026",
  "artist": "Journey",
  "category": "Tours",
  "announcedOn": "2026-12-09",
  "title": "Deen Castronovo leaves Journey to focus on himself and his family",
  "summary": "Deen Castronovo announced on December 9, 2026, that he is stepping down as Journey’s drummer. In a message to fans, he said he had made the decision after careful consideration and wanted to focus on himself and his family.\n\nThe announcement follows his November absence from the band’s Final Frontier tour for personal health matters. Steve Murphy filled in on drums for the remaining November concerts. Castronovo initially hoped to return, but his December statement confirms that he is leaving the band.\n\nCastronovo first joined Journey in 1998, remained until 2015 and returned in 2021. Alongside his drumming, he contributed lead and backing vocals during the band’s concerts.\n\nIn his farewell message, he thanked fans for their support and his bandmates for their years together. He also indicated that music would remain part of his life, without announcing a new project.\n\nNo permanent replacement had been announced in the December 9 reports. Murphy’s role covering the tour dates should not be read as confirmation that he has become Journey’s permanent drummer.",
  "photo": {
  "src": "/images/news/deen-castronovo-user.jpeg",
  "width": 387,
  "height": 516,
  "alt": "Deen Castronovo on stage holding drumsticks",
  "caption": "Deen Castronovo. Image supplied by Scott Johnson."
},
  "source": {
    "name": "Loudwire · December 9 departure report",
    "url": "https://loudwire.com/deen-castronovo-leaves-journey/"
  },
  "references": [
    {
      "name": "Deen Castronovo · Original departure statement",
      "url": "https://www.instagram.com/p/DguwSePGqY9/"
    },
    {
      "name": "JamBase · Statement and tour timeline",
      "url": "https://www.jambase.com/article/journey-deen-castronovo-departs"
    }
  ]
},
{
  "id": "skynyrd-foreigner-double-trouble-2027",
  "artist": "Lynyrd Skynyrd & Foreigner",
  "category": "Tours",
  "announcedOn": "2026-12-08",
  "title": "Lynyrd Skynyrd and Foreigner announce 2027 Double Trouble Double Vision tour",
  "summary": "Lynyrd Skynyrd and Foreigner announced a new 16-city U.S. leg of their co-headlining Double Trouble Double Vision Tour on December 8, 2026. The run begins August 20, 2027, in Syracuse, New York, and ends September 25 in Ridgefield, Washington.\n\nThe bands previously took the tour to 19 North American cities in summer 2026. Johnny Van Zant noted that 2027 marks his 40th year as Lynyrd Skynyrd’s frontman.\n\nSix Gun Sally open the first six concerts, August 20–29. Whale join the remaining dates, September 3–25. The complete announced itinerary appears below, with the support act identified for each show.\n\nPresales began December 9, with artist presales starting at 10 a.m. local venue time. General ticket sales begin Friday, December 11, at 10 a.m. local venue time through the bands’ official websites.",
  "photo": {
    "src": "/images/news/skynyrd-2019.jpg",
    "width": 4000,
    "height": 2670,
    "alt": "Lynyrd Skynyrd performing at Hellfest in 2019",
    "caption": "Lynyrd Skynyrd at Hellfest, June 23, 2019. Archive photograph; the lineup shown is from 2019.",
    "credit": "Selbymay",
    "url": "https://commons.wikimedia.org/wiki/File:Hellfest2019LynyrdSkynyrd_07.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "tourDates": [
    {
      "date": "2027-08-20",
      "city": "Syracuse, NY",
      "venue": "Empower Federal Credit Union Amphitheater at Lakeview · Support: Six Gun Sally"
    },
    {
      "date": "2027-08-21",
      "city": "Darien Center, NY",
      "venue": "Darien Lake Amphitheater · Support: Six Gun Sally"
    },
    {
      "date": "2027-08-22",
      "city": "Cuyahoga Falls, OH",
      "venue": "Blossom Music Center · Support: Six Gun Sally"
    },
    {
      "date": "2027-08-27",
      "city": "Burgettstown, PA",
      "venue": "The Pavilion at Star Lake · Support: Six Gun Sally"
    },
    {
      "date": "2027-08-28",
      "city": "Virginia Beach, VA",
      "venue": "Veterans United Home Loans Amphitheater · Support: Six Gun Sally"
    },
    {
      "date": "2027-08-29",
      "city": "Raleigh, NC",
      "venue": "Coastal Credit Union Music Park at Walnut Creek · Support: Six Gun Sally"
    },
    {
      "date": "2027-09-03",
      "city": "Franklin, TN",
      "venue": "FirstBank Amphitheater · Support: Whale"
    },
    {
      "date": "2027-09-04",
      "city": "Orange Beach, AL",
      "venue": "The Wharf Amphitheater · Support: Whale"
    },
    {
      "date": "2027-09-05",
      "city": "Birmingham, AL",
      "venue": "Coca-Cola Amphitheater · Support: Whale"
    },
    {
      "date": "2027-09-09",
      "city": "Fort Worth, TX",
      "venue": "Ariat Arena · Support: Whale"
    },
    {
      "date": "2027-09-10",
      "city": "Brandon, MS",
      "venue": "Brandon Amphitheater · Support: Whale"
    },
    {
      "date": "2027-09-16",
      "city": "Long Beach, CA",
      "venue": "F&M Bank Amphitheater · Support: Whale"
    },
    {
      "date": "2027-09-17",
      "city": "Wheatland, CA",
      "venue": "Toyota Amphitheatre · Support: Whale"
    },
    {
      "date": "2027-09-19",
      "city": "Mountain View, CA",
      "venue": "Shoreline Amphitheater · Support: Whale"
    },
    {
      "date": "2027-09-24",
      "city": "Bend, OR",
      "venue": "Hayden Homes Amphitheater · Support: Whale"
    },
    {
      "date": "2027-09-25",
      "city": "Ridgefield, WA",
      "venue": "Cascades Amphitheater · Support: Whale"
    }
  ],
  "tourHeading": "2027 tour dates and opening acts",
  "tourCheckedOn": "2026-12-10",
  "tourUrl": "https://www.lynyrdskynyrd.com/",
  "source": {
    "name": "Live Nation · Official December 8 announcement",
    "url": "https://news.livenationentertainment.com/news/lynyrd-skynyrd-and-foreigner-to-join-forces-again-in-2027-for-co-headline-double-trouble-double-vision-tour"
  },
  "references": [
    {
      "name": "Foreigner · Official tour and tickets",
      "url": "https://www.foreigneronline.com/"
    }
  ]
},
{
  "id": "who-teenage-cancer-trust-2027",
  "artist": "The Who",
  "category": "Tours",
  "announcedOn": "2026-12-08",
  "title": "The Who announce two Royal Albert Hall shows for Teenage Cancer Trust",
  "summary": "The Who will perform at London’s Royal Albert Hall on March 17 and 19, 2027, as part of the annual Teenage Cancer Trust concert series. The dates were announced December 8, 2026, with special guests still to be named.\n\nGarbage singer Shirley Manson is curating the March 15–21 series, succeeding The Cure’s Robert Smith. Garbage will perform with a full orchestra on March 20, joined by Jehnny Beth. Other announced performers include The Breeders, Kate Nash, Peaches and Nova Twins. The March 15 headliner remains unannounced.\n\nRoger Daltrey helped launch the Royal Albert Hall charity concerts in 2000. The events raise money for specialist care and support for teenagers and young adults with cancer.\n\nTickets go on sale Friday, December 11, at 11 a.m. GMT, which is 6 a.m. Eastern. Official sellers include the Royal Albert Hall, Ticketmaster and Gigs and Tours. The complete week’s announced schedule is below.",
  "photo": {
    "src": "/images/news/the-who-2020.jpg",
    "width": 1600,
    "height": 898,
    "alt": "Pete Townshend playing an acoustic guitar under blue stage lighting",
    "caption": "Pete Townshend performing on February 14, 2020. Archive photograph, not a 2027 charity concert. Resized for display.",
    "credit": "Raph_PH",
    "url": "https://commons.wikimedia.org/wiki/File:WhoPryzm140220_(49647757532).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "tourHeading": "Teenage Cancer Trust 2027 concert week",
  "tourDates": [
    {
      "date": "2027-03-15",
      "city": "London, UK",
      "venue": "Royal Albert Hall · Headliner to be announced"
    },
    {
      "date": "2027-03-16",
      "city": "London, UK",
      "venue": "Royal Albert Hall · A Night of Comedy"
    },
    {
      "date": "2027-03-17",
      "city": "London, UK",
      "venue": "Royal Albert Hall · The Who + special guests"
    },
    {
      "date": "2027-03-18",
      "city": "London, UK",
      "venue": "Royal Albert Hall · The Breeders + Kate Nash"
    },
    {
      "date": "2027-03-19",
      "city": "London, UK",
      "venue": "Royal Albert Hall · The Who + special guests"
    },
    {
      "date": "2027-03-20",
      "city": "London, UK",
      "venue": "Royal Albert Hall · Garbage + orchestra + Jehnny Beth"
    },
    {
      "date": "2027-03-21",
      "city": "London, UK",
      "venue": "Royal Albert Hall · Peaches + Nova Twins"
    }
  ],
  "tourUrl": "https://www.teenagecancertrust.org/events/music-and-entertainment/teenage-cancer-trust-concert-royal-albert-hall",
  "tourCheckedOn": "2026-12-10",
  "source": {
    "name": "The Who · Official December 8 announcement",
    "url": "https://www.thewho.com/teenage-cancer-trust-announce-their-2027-shows/"
  }
},
{
  "id": "chicago-styx-windy-cities-2027",
  "artist": "Chicago & Styx",
  "category": "Tours",
  "announcedOn": "2026-12-07",
  "title": "Chicago and Styx announce 2027 Windy Cities encore tour",
  "summary": "Chicago and Styx announced 13 co-headlining U.S. concerts on December 7, 2026, extending their Windy Cities Tour into summer 2027. The new run opens July 13 at Maine Savings Amphitheater in Bangor, Maine, and ends August 5 at Ariat Arena in Fort Worth, Texas.\n\nThe two bands first toured together as co-headliners in 2026. The 2027 itinerary includes stops in New York, Connecticut, Pennsylvania, Michigan, Minnesota, New Jersey, Virginia, Tennessee and Arkansas. The complete announced schedule is listed below.\n\nArtist presales and VIP-package sales begin Tuesday, December 8, at 10 a.m. local venue time. Additional presales follow during the week, with general ticket sales starting Friday, December 11, at 10 a.m. local venue time. Ticket links are available through Chicago’s official tour page.",
  "photo": {
    "src": "/images/news/styx-2017.jpg",
    "width": 2048,
    "height": 1324,
    "alt": "Styx performing together on stage in Cedar Park, Texas",
    "caption": "Styx at the HEB Center in Cedar Park, Texas, July 31, 2017. Archive photograph; lineup shown is from 2017.",
    "credit": "Ralph Arvesen",
    "url": "https://commons.wikimedia.org/wiki/File:Styx_2017.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "companionPhoto": {
    "src": "/images/news/chicago-robert-lamm-2007.jpg",
    "width": 1024,
    "height": 844,
    "alt": "Chicago keyboardist Robert Lamm performing live",
    "caption": "Chicago keyboardist Robert Lamm in an archive concert photograph dated May 24, 2007.",
    "credit": "minds-eye",
    "url": "https://commons.wikimedia.org/wiki/File:Chicago_band.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "tourDates": [
    {
      "date": "2027-07-13",
      "city": "Bangor, ME",
      "venue": "Maine Savings Amphitheater"
    },
    {
      "date": "2027-07-15",
      "city": "Bethel, NY",
      "venue": "Bethel Woods Center for the Arts"
    },
    {
      "date": "2027-07-16",
      "city": "Uncasville, CT",
      "venue": "Mohegan Sun Arena"
    },
    {
      "date": "2027-07-18",
      "city": "Hershey, PA",
      "venue": "GIANT Center"
    },
    {
      "date": "2027-07-20",
      "city": "Darien Center, NY",
      "venue": "Darien Lake Amphitheater"
    },
    {
      "date": "2027-07-21",
      "city": "Clarkston, MI",
      "venue": "Pine Knob Music Theatre"
    },
    {
      "date": "2027-07-23",
      "city": "Shakopee, MN",
      "venue": "Mystic Lake Amphitheater"
    },
    {
      "date": "2027-07-29",
      "city": "Syracuse, NY",
      "venue": "Empower FCU Amphitheater"
    },
    {
      "date": "2027-07-30",
      "city": "Holmdel, NJ",
      "venue": "PNC Bank Arts Center"
    },
    {
      "date": "2027-07-31",
      "city": "Virginia Beach, VA",
      "venue": "Veterans United Home Loans Amphitheater"
    },
    {
      "date": "2027-08-02",
      "city": "Franklin, TN",
      "venue": "FirstBank Amphitheater"
    },
    {
      "date": "2027-08-04",
      "city": "Rogers, AR",
      "venue": "Walmart AMP"
    },
    {
      "date": "2027-08-05",
      "city": "Fort Worth, TX",
      "venue": "Ariat Arena"
    }
  ],
  "tourHeading": "2027 Windy Cities Tour dates",
  "tourUrl": "https://chicagotheband.com/tour/",
  "tourCheckedOn": "2026-12-08",
  "source": {
    "name": "Chicago · Official tour announcement",
    "url": "https://chicagotheband.com/news/chicago-styx-reunite-the-windy-cities-encore/"
  },
  "references": [
    {
      "name": "Chicago · Official itinerary and ticket links",
      "url": "https://chicagotheband.com/tour/"
    },
    {
      "name": "JamBase · December 7 tour report",
      "url": "https://www.jambase.com/article/chicago-styx-windy-cities-tour-dates-2027"
    }
  ]
},
{
  "id": "ozzy-mama-coming-home-final-video-2026",
  "artist": "Ozzy Osbourne",
  "category": "Screen & Stage",
  "announcedOn": "2026-12-03",
  "dateLabel": "Released",
  "title": "Ozzy Osbourne’s final “Mama, I’m Coming Home” performance gets official video release",
  "summary": "An official performance video of Ozzy Osbourne singing “Mama, I’m Coming Home” at his farewell concert was released on December 3, 2026, on what would have been his 78th birthday. The live audio is also available digitally.\n\nThe footage comes from Back to the Beginning, held at Villa Park in Birmingham on July 5, 2025. That concert marked Osbourne’s final appearance both as a solo performer and with Black Sabbath. He died 17 days later, on July 22, aged 76.\n\n“Mama, I’m Coming Home” originally appeared on Osbourne’s 1991 album No More Tears. Osbourne, Zakk Wylde and Lemmy Kilmister share the songwriting credit.\n\nThe new clip previews the December 11, 2026, home release of the Back to the Beginning concert film and live soundtrack. Fans can watch the official performance through the video link below.",
  "photo": {
    "src": "/images/news/ozzy-2007.jpg",
    "width": 1400,
    "height": 1047,
    "alt": "Ozzy Osbourne singing on a concert stage with his band behind him",
    "caption": "Ozzy Osbourne performing in Spain in 2007. Archive photograph, not his July 2025 farewell concert. Resized for display.",
    "credit": "joxeankoret",
    "url": "https://commons.wikimedia.org/wiki/File:Ozzy_Osbourne.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "source": {
    "name": "Universal Music · Official video-release announcement",
    "url": "https://www.universal-music.co.jp/black-sabbath/news/2026-12-04-3/"
  },
  "references": [
    {
      "name": "Watch · Official Mama, I’m Coming Home performance",
      "url": "https://www.youtube.com/watch?v=FuGcyzQrLN4"
    },
    {
      "name": "Blabbermouth · Audio, credits and December 11 release",
      "url": "https://blabbermouth.net/news/watch-ozzy-osbournes-emotional-mama-im-coming-home-performance-from-final-back-to-the-beginning-concert"
    }
  ]
},
{
  "id": "pink-floyd-dogs-early-rough-mix-2026",
  "artist": "Pink Floyd",
  "category": "Releases",
  "announcedOn": "2026-12-03",
  "dateLabel": "Released",
  "title": "Pink Floyd release unheard early “Dogs” mix ahead of Animals 50",
  "summary": "Pink Floyd released “Dogs (Early Version Rough Mix)” on December 3, 2026, offering another preview of the Animals 50 anniversary collection due January 22, 2027. The previously unheard recording is accompanied by an official visualizer.\n\nThe release date marks 50 years since the inflatable pig known as Algie broke free above Battersea Power Station during the photo shoot for the Animals artwork on December 3, 1976.\n\nThe visualizer draws on the Animals era. It was created by Dilly Gent and Justin Daashuur Hopkins in collaboration with photographer and Sony Music creative director Josh Cheuse.\n\nAnimals 50 brings together the original album, James Guthrie’s 2018 remix and archive recordings. Its rarities include early versions of “Dogs” and “Sheep,” while the deluxe and digital editions include a May 1977 Oakland concert recording.\n\nThe new “Dogs” release gives listeners an early recording to compare with the version released on Animals in 1977. Watch the official visualizer through the link below.",
  "photo": {
    "src": "/images/news/battersea-2006.jpg",
    "width": 2532,
    "height": 1685,
    "alt": "Battersea Power Station illuminated at night beside the River Thames",
    "caption": "Battersea Power Station in London, March 11, 2006. The building appears on Pink Floyd’s Animals cover. Archive photograph, not the 1976 photo shoot.",
    "credit": "CGP Grey · www.cgpgrey.com",
    "url": "https://commons.wikimedia.org/wiki/File:Battersea_Power_Station_at_Night_4888761268.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "Classic Rock · December 3 release report",
    "url": "https://www.loudersound.com/music/albums/pink-floyd-animals-50-dogs-inflatable-pig-algie"
  },
  "references": [
    {
      "name": "Watch · Pink Floyd’s official Dogs visualizer",
      "url": "https://www.youtube.com/watch?v=V3fZoj_OO9I"
    },
    {
      "name": "Pink Floyd · Animals 50 collection",
      "url": "https://www.pinkfloyd.com/pink-floyd-announce-animals-50/"
    }
  ]
},
{
  "id": "rem-stipe-buck-swan-swan-h-athens-2026",
  "artist": "R.E.M.",
  "category": "Screen & Stage",
  "announcedOn": "2026-12-05",
  "dateLabel": "Reported",
  "title": "Michael Stipe and Peter Buck reunite for “Swan Swan H” in Athens",
  "summary": "Michael Stipe and Peter Buck performed R.E.M.’s “Swan Swan H” together at the 40 Watt Club in Athens, Georgia, on December 4, 2026. The appearance was part of an event celebrating a 40th-anniversary restoration of the music documentary Athens, GA: Inside/Out.\n\nAccording to Stereogum’s December 5 report, Stipe had not sung the song live since 2005. “Swan Swan H” appeared on R.E.M.’s 1986 album Lifes Rich Pageant, and the group also performed an acoustic version in the documentary.\n\nBuck also joined a tribute to Flat Duo Jets’ Dexter Romweber that night, playing the Everly Brothers’ “All I Have to Do Is Dream,” another song R.E.M. covered in Inside/Out.\n\nThe Stipe-and-Buck appearance follows occasional performances involving different combinations of R.E.M.’s members since the band ended in 2011. All four founding members performed at their Songwriters Hall of Fame induction in 2024.\n\nThis was a special appearance by Stipe and Buck. The reports do not announce a full-band reunion or a new R.E.M. tour. Performance videos are linked in Stereogum’s coverage below.",
  "photo": {
    "src": "/images/news/rem-stipe-buck-1985.jpg",
    "width": 1280,
    "height": 825,
    "alt": "Michael Stipe singing beside guitarist Peter Buck during an R.E.M. concert",
    "caption": "Michael Stipe, left, and Peter Buck in Ghent, Belgium, on R.E.M.’s 1985 tour. Archive photograph, not the December 2026 appearance. Resized Wikimedia version.",
    "credit": "Yves Lorson",
    "url": "https://commons.wikimedia.org/wiki/File:R.E.M.,_Belgium,_1985.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "Stereogum · December 5 report and performance footage",
    "url": "https://stereogum.com/2526453/r-e-m-s-michael-stipe-peter-buck-play-swan-swan-h-for-the-first-time-in-21-years/news"
  },
  "references": [
    {
      "name": "NME · December 5 performance report",
      "url": "https://www.nme.com/news/music/watch-r-e-m-s-michael-stipe-and-peter-buck-reunite-to-perform-swan-swan-h-for-first-time-in-21-years-3977854"
    }
  ]
},
{
  "id": "eagles-sphere-march-2027",
  "artist": "Eagles",
  "category": "Tours",
  "announcedOn": "2026-11-30",
  "title": "Eagles add two March 2027 shows at Sphere",
  "summary": "The Eagles have added Friday, March 26, and Saturday, March 27, 2027, to their Sphere residency in Las Vegas. Both concerts begin at 8:30 p.m. Las Vegas time, according to Ticketmaster’s event listings.\n\nThe band’s November 30 announcement brings the residency to 76 scheduled shows. The Eagles say the run passed one million tickets sold at the November 14 performance, becoming the first residency at Sphere to reach that milestone. The residency began in September 2024.\n\nArtist presale begins Wednesday, December 9, at 10 a.m. Pacific, or 1 p.m. Eastern. Fans can register through the Eagles’ official website. General ticket sales begin Friday, December 11, at the same time.\n\nThe two new March dates follow the previously announced December 2026 and January 2027 concerts. Tickets for each March show are listed separately on Ticketmaster; links appear below.",
  "photo": {
    "src": "/images/news/eagles-2008.jpg",
    "width": 1000,
    "height": 667,
    "alt": "The Eagles performing onstage with guitars during their 2008 tour",
    "caption": "The Eagles on their Long Road Out of Eden tour in 2008, including Glenn Frey. Archive photo; not the current Sphere lineup.",
    "credit": "Steve Alexander",
    "url": "https://commons.wikimedia.org/wiki/File:The_Eagles_in_performance,_2008.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "tourHeading": "New Sphere concerts · 2027",
  "tourCheckedOn": "December 4, 2026",
  "tourUrl": "https://eagles.com/",
  "tourDates": [
    {
      "date": "2027-03-26",
      "dateLabel": "Fri, Mar 26, 2027 · 8:30 p.m.",
      "city": "Las Vegas, NV",
      "venue": "Sphere · local show time"
    },
    {
      "date": "2027-03-27",
      "dateLabel": "Sat, Mar 27, 2027 · 8:30 p.m.",
      "city": "Las Vegas, NV",
      "venue": "Sphere · local show time"
    }
  ],
  "source": {
    "name": "Eagles · November 30 band announcement",
    "url": "https://eagles.com/blogs/news/eagles-live-in-concert-at-sphere-5"
  },
  "references": [
    {
      "name": "Eagles · Artist presale registration",
      "url": "https://eagles.com/"
    },
    {
      "name": "Ticketmaster · March 26, 2027",
      "url": "https://www.ticketmaster.com/eagles-live-at-sphere-las-vegas-nevada-03-26-2027/event/1700654C9E598994"
    },
    {
      "name": "Ticketmaster · March 27, 2027",
      "url": "https://www.ticketmaster.com/eagles-live-at-sphere-las-vegas-03-27-2027/event/1700654C9E6089A2"
    }
  ]
},
{
  "id": "mastodon-supernaut-ozzy-tribute-2026",
  "artist": "Mastodon",
  "category": "Releases",
  "announcedOn": "2026-12-03",
  "dateLabel": "Released",
  "title": "Mastodon honor Ozzy Osbourne with a studio recording of “Supernaut”",
  "summary": "Mastodon released a studio cover of Black Sabbath’s “Supernaut” on December 3, 2026, marking what would have been Ozzy Osbourne’s 78th birthday. The digital single is issued through Loma Vista Recordings.\n\nThe song originally appeared on Black Sabbath’s 1972 album Vol. 4. Mastodon performed their version at Back to the Beginning, the farewell concert for Osbourne and Black Sabbath at Villa Park in Birmingham on July 5, 2025. Osbourne died on July 22, aged 76.\n\nThe new release is a studio recording rather than the live performance from the farewell show. A visualizer accompanies it, and Mastodon’s official store also lists a seven-inch vinyl edition. Fans can hear the single through streaming services and check the band’s store for physical availability.",
  "photo": {
    "src": "/images/news/ozzy-2007.jpg",
    "width": 1400,
    "height": 1047,
    "alt": "Ozzy Osbourne singing on a concert stage with his band behind him",
    "caption": "Ozzy Osbourne performing in Spain in 2007. Archive photograph of the artist honored by Mastodon; resized for display.",
    "credit": "joxeankoret",
    "url": "https://commons.wikimedia.org/wiki/File:Ozzy_Osbourne.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "source": {
    "name": "Classic Rock · December 3 release report",
    "url": "https://www.loudersound.com/news/mastodon-stream-black-sabbath-supernaut-studio-cover-2026"
  },
  "references": [
    {
      "name": "Apple Music · Release date and single",
      "url": "https://music.apple.com/us/album/supernaut-single/6836443879"
    },
    {
      "name": "Mastodon · Official seven-inch release",
      "url": "https://shop.mastodonrocks.com/products/supernaut"
    },
    {
      "name": "Mastodon · Official visualizer",
      "url": "https://www.youtube.com/watch?v=mOtX8muBWZ0"
    }
  ]
},
{
  "id": "toto-canada-us-anniversary-2027",
  "artist": "Toto",
  "category": "Tours",
  "announcedOn": "2026-12-01",
  "title": "Toto announce 19 Canadian and U.S. concerts for their 50th-anniversary tour",
  "summary": "Toto have announced 19 concerts in Canada and the United States as part of their 2027 50th-anniversary celebration. The run opens April 10 in Enoch, Alberta, and ends May 5 in Port Chester, New York.\n\nThe December 1 announcement includes Canadian stops in Calgary, Saskatoon, Winnipeg, Thunder Bay, Windsor, Niagara Falls, Ottawa and Montreal. U.S. appearances include Uncasville, Bethlehem, Atlantic City, Williamsport and Huntington, alongside shows in North Dakota, Minnesota and Indiana.\n\nTickets go on general sale December 4, 2026, at 10 a.m. local time. The official announcement provides the full itinerary and ticket information.\n\nGuitarist Steve Lukather and singer Joseph Williams lead the current lineup, joined by Warren Ham, John Pierce, Keith Carlock, Dennis Atlas and Rai Thistlethwayte. The anniversary touring begins in Asia in March, before the North American run, with Europe following during the summer.",
  "photo": {
    "src": "/images/news/toto-2012.jpg",
    "width": 2946,
    "height": 1403,
    "alt": "Members of Toto posed together in a 2012 group photograph",
    "caption": "Toto in a 2012 archive photograph, showing an earlier lineup rather than the full 2027 touring band. Cropped Wikimedia version.",
    "credit": "MEP Entertainment AB",
    "url": "https://commons.wikimedia.org/wiki/File:Toto_core_members.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
  },
  "source": {
    "name": "Toto · December 1 official announcement and full schedule",
    "url": "https://totoofficial.com/2026/12/toto-announces-plan-to-tour-canada-in-april-2027/"
  }
},
{
  "id": "bonnie-raitt-bruce-hornsby-tide-will-rise-2027",
  "artist": "Bonnie Raitt & Bruce Hornsby",
  "category": "Tours",
  "announcedOn": "2026-11-30",
  "title": "Bonnie Raitt teams with Bruce Hornsby for 16-date summer tour",
  "summary": "Bonnie Raitt and her band will tour with special guests Bruce Hornsby & The Noisemakers in summer 2027. Announced November 30, The Tide Will Rise tour includes 16 concerts from June 3 in Rochester, New York, through July 3 in Shelburne, Vermont.\n\nThe itinerary includes two nights at New York’s Beacon Theatre and two at Wolf Trap in Vienna, Virginia. Other stops include Philadelphia, Boston, Bangor and Holmdel, New Jersey.\n\nFan presales for most concerts begin December 1 at 10 a.m. Eastern, followed by general sales December 4 at 10 a.m. Eastern. There are exceptions: the Selbyville concert goes on sale December 11, while the two Wolf Trap dates go on sale February 26, 2027, all at 10 a.m. Eastern. Raitt’s official tour page links to each show’s ticket information.\n\nThe tour renews a long musical partnership. Hornsby played on Raitt’s 1991 recording “I Can’t Make You Love Me.” Raitt sang on his 1993 song “The Tide Will Rise,” which gives the tour its name, and appears on “Ecstatic” from his 2026 album Indigo Park.\n\nRaitt has said she plans to perform songs with Hornsby at the end of the show.",
  "photo": {
    "src": "/images/news/bonnie-raitt-2004.jpg",
    "width": 694,
    "height": 969,
    "alt": "Bonnie Raitt playing electric guitar onstage",
    "caption": "Bonnie Raitt at the New Orleans Jazz & Heritage Festival, April 23, 2004. Archive photograph.",
    "credit": "Masahiro Sumori",
    "url": "https://commons.wikimedia.org/wiki/File:BonnieRaitt2004.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "companionPhoto": {
    "src": "/images/news/bruce-hornsby-2012.jpg",
    "width": 2048,
    "height": 1152,
    "alt": "Bruce Hornsby singing and playing piano at the Wanee Festival",
    "caption": "Bruce Hornsby at the Wanee Festival in 2012. Archive photograph.",
    "credit": "Mark Johnson",
    "url": "https://commons.wikimedia.org/wiki/File:Bruce_Hornsby_at_the_Wanee_Festival_in_2012_(1).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "tourDates": [
    {
      "date": "2027-06-03",
      "city": "Rochester, NY",
      "venue": "Kodak Center"
    },
    {
      "date": "2027-06-04",
      "city": "Verona, NY",
      "venue": "Turning Stone Resort Casino"
    },
    {
      "date": "2027-06-06",
      "city": "Hershey, PA",
      "venue": "Hershey Theatre"
    },
    {
      "date": "2027-06-08",
      "city": "New York, NY",
      "venue": "Beacon Theatre"
    },
    {
      "date": "2027-06-09",
      "city": "New York, NY",
      "venue": "Beacon Theatre"
    },
    {
      "date": "2027-06-12",
      "city": "Vienna, VA",
      "venue": "Wolf Trap"
    },
    {
      "date": "2027-06-13",
      "city": "Vienna, VA",
      "venue": "Wolf Trap"
    },
    {
      "date": "2027-06-16",
      "city": "Selbyville, DE",
      "venue": "Freeman Arts Pavilion"
    },
    {
      "date": "2027-06-18",
      "city": "Bethel, NY",
      "venue": "Bethel Woods Center for the Arts"
    },
    {
      "date": "2027-06-19",
      "city": "Holmdel, NJ",
      "venue": "PNC Bank Arts Center"
    },
    {
      "date": "2027-06-22",
      "city": "Philadelphia, PA",
      "venue": "The Met Philadelphia"
    },
    {
      "date": "2027-06-24",
      "city": "Bridgeport, CT",
      "venue": "Hartford HealthCare Amphitheater"
    },
    {
      "date": "2027-06-27",
      "city": "Gilford, NH",
      "venue": "BankNH Pavilion"
    },
    {
      "date": "2027-06-30",
      "city": "Boston, MA",
      "venue": "Leader Bank Pavilion"
    },
    {
      "date": "2027-07-02",
      "city": "Bangor, ME",
      "venue": "Maine Savings Amphitheater"
    },
    {
      "date": "2027-07-03",
      "city": "Shelburne, VT",
      "venue": "Ben & Jerry’s Concerts on the Green at Shelburne Museum"
    }
  ],
  "tourHeading": "The Tide Will Rise · 2027 concert schedule",
  "tourUrl": "https://www.bonnieraitt.com/tour/",
  "tourCheckedOn": "December 1, 2026",
  "source": {
    "name": "Bonnie Raitt · Official tour dates and ticket information",
    "url": "https://www.bonnieraitt.com/tour/"
  },
  "references": [
    {
      "name": "JamBase · November 30 tour announcement",
      "url": "https://www.jambase.com/article/bonnie-raitt-bruce-hornsby-tour-dates-2027"
    },
    {
      "name": "Ultimate Classic Rock · Collaboration history and itinerary",
      "url": "https://ultimateclassicrock.com/bonnie-raitt-bruce-hornsby-tour-dates-2027/"
    }
  ]
},
{
  "id": "peter-gabriel-oi-release-2026",
  "artist": "Peter Gabriel",
  "category": "Releases",
  "announcedOn": "2026-11-27",
  "dateLabel": "Released",
  "title": "Peter Gabriel releases o\\i, completing his two-album project",
  "summary": "Peter Gabriel released o\\i on November 27, 2026. The 13-song album follows 2023’s i/o and completes a 25-track project spanning the two records. Gabriel introduced the new material through releases timed to the full moon during 2026.\n\nThe album is available digitally, on vinyl and as a four-CD edition. Buyers can choose separate double-vinyl editions of the Bright-Side and Dark-Side mixes. The four-CD set includes both versions, with each mix spread across two discs, and a 32-page booklet.\n\nThe songs include “Been Undone,” “Put the Bucket Down,” “Who Are We Talking To?” and “Yes, It Will Go.” The latter features vocals from Gabriel’s daughter Melanie and was released on November 24, shortly before the complete album.\n\nThe companion albums address nature, time, technology and humanity’s place in the world. Gabriel describes o\\i as his longest album. Its release comes three years after i/o.\n\nThe release-day announcement also clarifies that the Dolby Atmos In-Side mixes are still being finished. Their release plans will be announced separately.",
  "photo": {
    "src": "/images/news/peter-gabriel-2023.jpg",
    "width": 1280,
    "height": 558,
    "alt": "Peter Gabriel performing with a headset microphone during his 2023 i/o tour",
    "caption": "Peter Gabriel on the i/o tour, June 19, 2023. Archive photo; black space added at the sides by Sebastián Arena. Resized Wikimedia version.",
    "credit": "Raph_PH; adaptation by Sebastián Arena",
    "url": "https://commons.wikimedia.org/wiki/File:Peter_Gabriel_en_2023_-_modified.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "Peter Gabriel · November 27 release announcement",
    "url": "https://petergabriel.com/news/oi-is-released-today/"
  },
  "references": [
    {
      "name": "Peter Gabriel · Album details",
      "url": "https://petergabriel.com/release/oi/"
    },
    {
      "name": "Peter Gabriel · Yes, It Will Go",
      "url": "https://petergabriel.com/release/yes-it-will-go/"
    }
  ]
},
{
  "id": "doors-debut-60th-anniversary-2027",
  "artist": "The Doors",
  "category": "Releases",
  "announcedOn": "2026-11-26",
  "dateLabel": "Reported",
  "title": "The Doors mark debut album’s 60th anniversary with 1966 session recordings",
  "summary": "The Doors’ self-titled debut will receive a 60th-anniversary edition on January 8, 2027. Rhino’s two-CD and digital collection pairs the 1967 album with working tapes from its 1966 recording sessions.\n\nThe bonus recordings follow the development of “Moonlight Drive,” “Indian Summer” and “I Looked At You” through complete takes, false starts and unfinished performances. The “I Looked At You” recordings are previously unreleased; the other two songs’ session recordings are appearing on CD for the first time.\n\nOther anniversary formats include a picture disc, a limited Rhino High Fidelity reel-to-reel edition and a 10-inch “Light My Fire” single. That single pairs the mono single edit, played at 78 rpm, with the mono album version at 45 rpm.\n\nJim Morrison, Ray Manzarek, Robby Krieger and John Densmore recorded the debut at Hollywood’s Sunset Sound with producer Paul Rothchild and engineer Bruce Botnick. Released in January 1967, it reached No. 2 on Billboard’s album chart. “Light My Fire” spent three weeks at No. 1.\n\nRhino also schedules an upgraded “Break On Through” video for January 1 and a new “Light My Fire” lyric video for January 4.",
  "photo": {
    "src": "/images/news/doors-1966.jpg",
    "width": 1715,
    "height": 1394,
    "alt": "The Doors in a black-and-white publicity photograph: Jim Morrison, John Densmore, Robby Krieger and Ray Manzarek",
    "caption": "The Doors in a November 1966 publicity photograph from their debut-album era.",
    "credit": "Joel Brodsky / APA",
    "url": "https://commons.wikimedia.org/wiki/File:The_Doors_1968.JPG",
    "license": "Public domain in the U.S.",
    "licenseUrl": "https://commons.wikimedia.org/wiki/File:The_Doors_1968.JPG#Licensing"
  },
  "source": {
    "name": "Rhino · 60th-anniversary release details",
    "url": "https://media.rhino.com/press-release/doors-60th-anniversary-edition"
  }
},
{
  "id": "andy-taylor-remembering-2026",
  "artist": "Andy Taylor",
  "category": "Remembering",
  "announcedOn": "2026-11-25",
  "dateLabel": "Announced",
  "title": "Remembering Andy Taylor, Duran Duran and Power Station guitarist",
  "summary": "Andy Taylor, the original Duran Duran guitarist who also co-founded the Power Station, has died at 65. His family and former bandmates announced the news on November 25, 2026. Their statement said he died peacefully at home, surrounded by family, on November 23 after a long battle with prostate cancer.\n\nTaylor played on the records that established Duran Duran internationally, including “Hungry Like the Wolf,” “Rio” and “The Reflex.” His guitar was part of the original lineup alongside Simon Le Bon, Nick Rhodes, John Taylor and Roger Taylor.\n\nWith bassist John Taylor, singer Robert Palmer and drummer Tony Thompson, he formed the Power Station. Their 1985 debut produced “Some Like It Hot” and a cover of T. Rex’s “Get It On (Bang a Gong).”\n\nHe left Duran Duran in 1986 and returned for the original lineup’s reunion from 2001 to 2006. He later contributed to the band’s 2023 album Danse Macabre.\n\nIn November 2022, Taylor publicly disclosed his stage-four metastatic prostate cancer diagnosis in a letter read during Duran Duran’s Rock & Roll Hall of Fame induction. He was unable to attend the ceremony.",
  "photo": {
    "src": "/images/news/andy-taylor-remembering-2026.png",
    "width": 1134,
    "height": 1310,
    "alt": "Andy Taylor holding a guitar, with a tribute reading Andy Taylor of Duran Duran, 1961–2026.",
    "caption": "Andy Taylor tribute image supplied by Scott Johnson."
  },
  "source": {
    "name": "Duran Duran · Family and band statement",
    "url": "https://duranduran.com/2026/andy-taylor-1961-2026/"
  },
  "references": [
    {
      "name": "Associated Press · November 25 obituary",
      "url": "https://apnews.com/article/2334d13b2b0b0196488721611036d977"
    },
    {
      "name": "Duran Duran · Andy Taylor’s 2022 letter",
      "url": "https://duranduran.com/2022/a-note-from-andy-taylor/"
    }
  ]
},
{
  "id": "u2-north-america-greatest-show-2027",
  "artist": "U2",
  "category": "Tours",
  "announcedOn": "2026-11-24",
  "title": "U2 announce 15 North American stadium shows for 2027",
  "summary": "U2 have announced 15 stadium concerts across the United States and Canada for 2027. The North American leg of Carnaval De Luz presents: The Greatest Show On Earth World Tour opens August 13 at Miami’s Hard Rock Stadium and closes October 18 at Vancouver’s BC Place.\n\nThe November 24 announcement includes two nights each at MetLife Stadium in East Rutherford, Rogers Stadium in Toronto and SoFi Stadium in Los Angeles. Stephen Wilson Jr. supports the August shows through September 14; The War on Drugs joins from September 27 through the end of the run.\n\nU2.com subscriber presales begin November 30 at 10 a.m. Visa presales follow December 2, and the artist presale begins December 3 at 10 a.m. local time. Fans must register for the artist presale by November 29 at 9 p.m. Eastern. General sales begin December 4 at 10 a.m.; check the official ticket links for local arrangements.\n\nThe tour follows the November 13 release of Carnaval De Luz, U2’s first album of new material in nine years. These North American shows follow previously announced Latin American, European and UK dates.",
  "tourDates": [
    {
      "date": "2027-08-13",
      "city": "Miami, FL",
      "venue": "Hard Rock Stadium"
    },
    {
      "date": "2027-08-17",
      "city": "Atlanta, GA",
      "venue": "Mercedes-Benz Stadium"
    },
    {
      "date": "2027-08-20",
      "city": "Baltimore, MD",
      "venue": "M&T Bank Stadium"
    },
    {
      "date": "2027-08-26",
      "city": "East Rutherford, NJ",
      "venue": "MetLife Stadium"
    },
    {
      "date": "2027-08-28",
      "city": "East Rutherford, NJ",
      "venue": "MetLife Stadium"
    },
    {
      "date": "2027-09-03",
      "city": "Chicago, IL",
      "venue": "Soldier Field"
    },
    {
      "date": "2027-09-07",
      "city": "Toronto, ON",
      "venue": "Rogers Stadium"
    },
    {
      "date": "2027-09-09",
      "city": "Toronto, ON",
      "venue": "Rogers Stadium"
    },
    {
      "date": "2027-09-14",
      "city": "Foxborough, MA",
      "venue": "Gillette Stadium"
    },
    {
      "date": "2027-09-27",
      "city": "Arlington, TX",
      "venue": "AT&T Stadium"
    },
    {
      "date": "2027-10-01",
      "city": "Los Angeles, CA",
      "venue": "SoFi Stadium"
    },
    {
      "date": "2027-10-02",
      "city": "Los Angeles, CA",
      "venue": "SoFi Stadium"
    },
    {
      "date": "2027-10-09",
      "city": "Las Vegas, NV",
      "venue": "Allegiant Stadium"
    },
    {
      "date": "2027-10-15",
      "city": "Santa Clara, CA",
      "venue": "Levi’s Stadium"
    },
    {
      "date": "2027-10-18",
      "city": "Vancouver, BC",
      "venue": "BC Place"
    }
  ],
  "tourHeading": "2027 North American stadium dates",
  "tourCheckedOn": "November 25, 2026",
  "tourUrl": "https://www.u2.com/pages/tours",
  "photo": {
    "src": "/images/news/u2-brussels-2017.jpg",
    "width": 1280,
    "height": 673,
    "alt": "Larry Mullen Jr., The Edge, Bono and Adam Clayton performing together onstage",
    "caption": "U2 on the Joshua Tree tour in Brussels on August 1, 2017. Archive photograph resized for display.",
    "credit": "Remy",
    "url": "https://commons.wikimedia.org/wiki/File:U2_on_Joshua_Tree_Tour_2017_Brussels_8-1-17.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "source": {
    "name": "U2 · November 24 tour announcement",
    "url": "https://www.u2.com/blogs/news/the-greatest-show-on-earth-set-for-north-america"
  },
  "references": [
    {
      "name": "Live Nation · Dates, support acts and ticket information",
      "url": "https://news.livenationentertainment.com/news/u2-announces-north-american-stadium-dates-for-carnaval-de-luz-presents-the-greatest-show-on-earth-world-tour-2027"
    }
  ]
},
{
  "id": "kiss-archival-box-sets-2027",
  "artist": "KISS",
  "category": "Releases",
  "announcedOn": "2026-11-15",
  "title": "KISS plan Love Gun and Alive II anniversary boxes, plus a 1977 Japan collection",
  "summary": "KISS have three archival box sets planned for 2027: 50th-anniversary editions of Love Gun and Alive II, and a collection of the band’s first Japanese concerts. Universal Music Enterprises executive Jeff Fura discussed the projects during the November 15 “Future of KISS” panel at KISS Kruise: Land-Locked in Las Vegas.\n\nThe Japan project, presented as KISS Conquers Japan 1977, is intended to contain all four Budokan concerts on vinyl and CD, plus soundcheck selections and full-length video from two performances. Longtime KISS engineer Eddie Kramer is mixing the collection, according to reporting on the panel.\n\nFura said mixing and some mastering work had begun on the Love Gun anniversary edition. The Alive II set was still being assembled. Both albums were originally released in 1977, making 2027 their 50th anniversary.\n\nThe sets revisit the era of Gene Simmons, Paul Stanley, Ace Frehley and Peter Criss. Love Gun includes “Christine Sixteen,” “Shock Me” and its title track; Alive II combines live material with five studio recordings, including “Rocket Ride.”\n\nExact release dates, prices and final track lists have not been announced. The proposed contents remain plans rather than a finalized preorder listing.",
  "photo": {
    "src": "/images/news/kiss-gene-simmons-o2-2019.jpg",
    "width": 1280,
    "height": 720,
    "alt": "Gene Simmons singing and playing bass in Kiss makeup and stage armor",
    "caption": "Gene Simmons at London’s O2 on July 11, 2019. Archive photograph from the End of the Road tour; not the original 1977 lineup or artwork for the planned box sets. Resized Wikimedia thumbnail.",
    "credit": "Raph_PH",
    "url": "https://commons.wikimedia.org/wiki/File:KissO2110719_(48692469608).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "Blabbermouth · November 22 panel reporting",
    "url": "https://blabbermouth.net/news/kiss-to-release-50th-anniversary-love-gun-and-alive-ii-deluxe-box-sets-in-2027"
  },
  "references": [
    {
      "name": "Blabbermouth · November 16 Japan box-set report",
      "url": "https://blabbermouth.net/news/kiss-to-release-conquers-japan-1977-live-box-set-in-2027"
    },
    {
      "name": "Ultimate Classic Rock · November 15 panel coverage",
      "url": "https://ultimateclassicrock.com/kiss-2027-box-sets/"
    }
  ]
},
{
  "id": "grand-theft-auto-vi-rock-songs-2026",
  "artist": "Grand Theft Auto VI",
  "category": "Screen & Stage",
  "announcedOn": "2026-11-20",
  "dateLabel": "Guide checked",
  "title": "Here Are All of the Rock Songs in Grand Theft Auto VI",
  "summary": "Grand Theft Auto VI’s music includes AC/DC, Aerosmith, Queen, Van Halen, the Police and Tom Petty, alongside metal from Black Sabbath, Iron Maiden, Metallica and Slayer. The game launched November 19, 2026, and its radio stations put decades of rock music into the streets of Vice City and the surrounding state of Leonida.\n\nV-Rock is hosted by Lindsey Buckingham and Michael McDonald. The Chamber 106.6 brings in Slayer’s Kerry King and Tom Araya for its metal programming. Emotion 98.3 covers ballads and soft rock, while Vice City FM includes new wave and pop-rock among its 1980s selections.\n\nThe station-by-station guide below was checked against Rockstar’s official music credits on November 20. It includes full V-Rock, Chamber and Emotion playlists, plus rock and rock-adjacent tracks from mixed-format stations and additional music credits. Genre boundaries overlap, so soft rock and new wave are included; this is not a list of every pop, country, blues or electronic track in the game.\n\nSome launch-day reports list songs absent from the official credits, including Metallica’s “Battery” and Stevie Nicks’s “For What It’s Worth.” Those have been left out of the verified tables pending confirmation. The new Power Trip song is titled “Mutual Death Warrant” in Rockstar’s credits; some reports give it a different name. The lists below follow the official credit.",
  "musicSections": [
    {
      "id": "v-rock",
      "title": "V-Rock · classic rock and hard rock",
      "note": "Hosted by Lindsey Buckingham and Michael McDonald. The complete station song list in Rockstar’s launch credits.",
      "tracks": [
        {
          "artist": "38 Special",
          "song": "Rockin' Into The Night"
        },
        {
          "artist": "AC/DC",
          "song": "Sin City"
        },
        {
          "artist": "Aerosmith",
          "song": "Livin' On The Edge"
        },
        {
          "artist": "April Wine",
          "song": "Roller"
        },
        {
          "artist": "Bad Company",
          "song": "Rock ‘N' Roll Fantasy"
        },
        {
          "artist": "Billy Squier",
          "song": "Everybody Wants You"
        },
        {
          "artist": "Blue Öyster Cult",
          "song": "Shooting Shark"
        },
        {
          "artist": "Bob Seger",
          "song": "Shakedown"
        },
        {
          "artist": "Bon Jovi",
          "song": "Runaway"
        },
        {
          "artist": "Christopher Cross",
          "song": "Ride Like the Wind"
        },
        {
          "artist": "David Lee Roth",
          "song": "Just Like Paradise"
        },
        {
          "artist": "Def Leppard",
          "song": "Pour Some Sugar On Me"
        },
        {
          "artist": "Def Leppard",
          "song": "Comin' Under Fire"
        },
        {
          "artist": "Dire Straits",
          "song": "Money For Nothing"
        },
        {
          "artist": "Eddie Money",
          "song": "Take Me Home Tonight"
        },
        {
          "artist": "Eric Clapton",
          "song": "Cocaine"
        },
        {
          "artist": "Eric Clapton",
          "song": "Bad Love"
        },
        {
          "artist": "Fleetwood Mac",
          "song": "Big Love"
        },
        {
          "artist": "Foreigner",
          "song": "Urgent"
        },
        {
          "artist": "Gerry Rafferty",
          "song": "Get It Right Next Time"
        },
        {
          "artist": "Gerry Rafferty",
          "song": "Right Down the Line"
        },
        {
          "artist": "Gino Vannelli",
          "song": "Black Cars"
        },
        {
          "artist": "Harry Nilsson",
          "song": "Jump into the Fire"
        },
        {
          "artist": "Huey Lewis & The News",
          "song": "I Want a New Drug"
        },
        {
          "artist": "Jane's Addiction",
          "song": "Had a Dad"
        },
        {
          "artist": "Jay Ferguson",
          "song": "Thunder Island"
        },
        {
          "artist": "Jefferson Starship",
          "song": "Find Your Way Back"
        },
        {
          "artist": "John Mellencamp",
          "song": "Jack & Diane"
        },
        {
          "artist": "John Parr",
          "song": "Naughty Naughty"
        },
        {
          "artist": "Kenny Loggins",
          "song": "Heart To Heart"
        },
        {
          "artist": "Kiss",
          "song": "Sure Know Something"
        },
        {
          "artist": "Lindsey Buckingham",
          "song": "Go Insane"
        },
        {
          "artist": "Loverboy",
          "song": "Lovin' Every Minute of It"
        },
        {
          "artist": "Michael McDonald",
          "song": "I Gotta Try"
        },
        {
          "artist": "Mötley Crüe",
          "song": "Dr. Feelgood"
        },
        {
          "artist": "Pete Townshend",
          "song": "Let My Love Open The Door"
        },
        {
          "artist": "Poison",
          "song": "Nothin' But A Good Time"
        },
        {
          "artist": "Queen",
          "song": "Hammer To Fall"
        },
        {
          "artist": "Red Rider",
          "song": "Lunatic Fringe"
        },
        {
          "artist": "REO Speedwagon",
          "song": "Take It On the Run"
        },
        {
          "artist": "Stephen Stills",
          "song": "Love the One You're With"
        },
        {
          "artist": "Stephen Stills",
          "song": "Stranger"
        },
        {
          "artist": "Stevie Nicks",
          "song": "Rooms on Fire"
        },
        {
          "artist": "Steve Winwood",
          "song": "Freedom Overspill"
        },
        {
          "artist": "Styx",
          "song": "Too Much Time On My Hands"
        },
        {
          "artist": "The Clash",
          "song": "Rock The Casbah"
        },
        {
          "artist": "The Doobie Brothers",
          "song": "Takin' It to the Streets"
        },
        {
          "artist": "The Kinks",
          "song": "Living On A Thin Line"
        },
        {
          "artist": "The Police",
          "song": "Driven To Tears"
        },
        {
          "artist": "The Rolling Stones",
          "song": "Emotional Rescue"
        },
        {
          "artist": "The Romantics",
          "song": "Talking In Your Sleep"
        },
        {
          "artist": "The Steve Miller Band",
          "song": "Take The Money And Run"
        },
        {
          "artist": "The Who",
          "song": "Bargain"
        },
        {
          "artist": "Tina Turner",
          "song": "Better Be Good to Me"
        },
        {
          "artist": "Todd Rundgren",
          "song": "I Saw the Light"
        },
        {
          "artist": "Tom Petty",
          "song": "Love Is A Long Road"
        },
        {
          "artist": "Tom Petty",
          "song": "You Wreck Me"
        },
        {
          "artist": "Tom Petty",
          "song": "Dogs on the Run"
        },
        {
          "artist": "Tom Petty",
          "song": "The Wild One, Forever"
        },
        {
          "artist": "Tom Petty",
          "song": "Wildflowers"
        },
        {
          "artist": "Tom Petty",
          "song": "Between Two Worlds"
        },
        {
          "artist": "Tom Petty",
          "song": "The Damage You've Done"
        },
        {
          "artist": "Toto",
          "song": "Georgy Porgy"
        },
        {
          "artist": "U2",
          "song": "The Unforgettable Fire"
        },
        {
          "artist": "Van Halen",
          "song": "Panama"
        },
        {
          "artist": "Warrant",
          "song": "Cherry Pie"
        },
        {
          "artist": "Warren Zevon",
          "song": "Lawyers, Guns and Money"
        },
        {
          "artist": "Whitesnake",
          "song": "Give Me All Your Love"
        },
        {
          "artist": "Yes",
          "song": "Rhythm of Love"
        },
        {
          "artist": "ZZ Top",
          "song": "Got Me Under Pressure"
        }
      ]
    },
    {
      "id": "the-chamber",
      "title": "The Chamber 106.6 · heavy metal",
      "note": "Hosted by Slayer’s Kerry King and Tom Araya, with Brian Posehn also credited. These are the tracks in the official station credits.",
      "tracks": [
        {
          "artist": "Anthrax",
          "song": "I Am the Law"
        },
        {
          "artist": "Black Sabbath",
          "song": "I"
        },
        {
          "artist": "Dio",
          "song": "We Rock"
        },
        {
          "artist": "Exodus",
          "song": "Bonded by Blood"
        },
        {
          "artist": "Flotsam & Jetsam",
          "song": "Hammerhead"
        },
        {
          "artist": "Iron Maiden",
          "song": "The Trooper"
        },
        {
          "artist": "Judas Priest",
          "song": "Freewheel Burning"
        },
        {
          "artist": "Mastodon",
          "song": "Blood and Thunder"
        },
        {
          "artist": "Megadeth",
          "song": "Symphony of Destruction"
        },
        {
          "artist": "Metallica",
          "song": "Master of Puppets"
        },
        {
          "artist": "Metallica",
          "song": "Seek & Destroy"
        },
        {
          "artist": "Overkill",
          "song": "Rotten to the Core"
        },
        {
          "artist": "Pantera",
          "song": "I'm Broken"
        },
        {
          "artist": "Sepultura",
          "song": "Territory"
        },
        {
          "artist": "Slayer",
          "song": "Raining Blood"
        },
        {
          "artist": "Slayer",
          "song": "Payback"
        },
        {
          "artist": "System Of A Down",
          "song": "Sugar"
        },
        {
          "artist": "Testament",
          "song": "Over the Wall"
        },
        {
          "artist": "TOOL",
          "song": "Sober"
        },
        {
          "artist": "Venom",
          "song": "Countess Bathory"
        },
        {
          "artist": "Voivod",
          "song": "Panorama"
        },
        {
          "artist": "Power Trip",
          "song": "Mutual Death Warrant"
        }
      ]
    },
    {
      "id": "emotion",
      "title": "Emotion 98.3 · soft rock and ballads",
      "note": "Hosted by Doug Stanhope as Doug Van Dyke. The full station playlist is included here, including its pop and soul crossovers.",
      "tracks": [
        {
          "artist": "Ace",
          "song": "How Long"
        },
        {
          "artist": "Air Supply",
          "song": "All Out of Love"
        },
        {
          "artist": "Bruce Hornsby And The Range",
          "song": "The Way It Is"
        },
        {
          "artist": "Captain & Tennille",
          "song": "But I Think It's A Dream"
        },
        {
          "artist": "Carly Simon",
          "song": "Coming Around Again"
        },
        {
          "artist": "Cheap Trick",
          "song": "The Flame"
        },
        {
          "artist": "Chicago",
          "song": "Hard to Say I'm Sorry / Get Away"
        },
        {
          "artist": "Chris Isaak",
          "song": "Lie To Me"
        },
        {
          "artist": "Chris Rea",
          "song": "Fool (If You Think It's Over)"
        },
        {
          "artist": "Cliff Richard",
          "song": "Devil Woman"
        },
        {
          "artist": "Def Leppard",
          "song": "Love Bites"
        },
        {
          "artist": "Double",
          "song": "The Captain of Her Heart"
        },
        {
          "artist": "Dr. Hook",
          "song": "When You're in Love With a Beautiful Woman"
        },
        {
          "artist": "Elton John",
          "song": "I Guess That's Why They Call It The Blues"
        },
        {
          "artist": "Eric Carmen",
          "song": "All By Myself"
        },
        {
          "artist": "Exile",
          "song": "Kiss You All Over"
        },
        {
          "artist": "Gary Wright",
          "song": "Dream Weaver"
        },
        {
          "artist": "George Michael",
          "song": "Father Figure"
        },
        {
          "artist": "Genesis",
          "song": "Tonight, Tonight, Tonight"
        },
        {
          "artist": "Heart",
          "song": "Alone"
        },
        {
          "artist": "Juice Newton",
          "song": "Angel Of The Morning"
        },
        {
          "artist": "Lindsey Buckingham",
          "song": "Trouble"
        },
        {
          "artist": "Patti Labelle, Michael McDonald",
          "song": "On My Own"
        },
        {
          "artist": "Phil Collins",
          "song": "In the Air Tonight"
        },
        {
          "artist": "Phil Collins",
          "song": "Against All Odds (Take a Look at Me Now)"
        },
        {
          "artist": "Robert Plant",
          "song": "In The Mood"
        },
        {
          "artist": "Ronnie Milsap",
          "song": "Stranger In My House"
        },
        {
          "artist": "Roxette",
          "song": "Listen to Your Heart"
        },
        {
          "artist": "Russ Ballard",
          "song": "Voices"
        },
        {
          "artist": "Scritti Politti",
          "song": "Overnite"
        },
        {
          "artist": "Stevie Nicks, Tom Petty and the Heartbreakers",
          "song": "Stop Draggin' My Heart Around"
        },
        {
          "artist": "The Cars",
          "song": "Drive"
        },
        {
          "artist": "The Doobie Brothers",
          "song": "It Keeps You Runnin'"
        },
        {
          "artist": "The Walker Brothers",
          "song": "No Regrets"
        },
        {
          "artist": "Will to Power",
          "song": "Baby, I Love Your Way / Freebird"
        }
      ]
    },
    {
      "id": "vice-city",
      "title": "Vice City FM · rock, new wave and pop-rock",
      "note": "Rock and rock-adjacent selections from the wider 1980s pop station. Pure pop, funk and dance selections are outside this guide’s scope.",
      "tracks": [
        {
          "artist": "A Flock Of Seagulls",
          "song": "Wishing (If I Had a Photograph of You)"
        },
        {
          "artist": "ABC",
          "song": "Vanity Kills"
        },
        {
          "artist": "Belouis Some",
          "song": "Imagination"
        },
        {
          "artist": "Big Audio Dynamite",
          "song": "E = MC2"
        },
        {
          "artist": "Billy Idol",
          "song": "Flesh For Fantasy"
        },
        {
          "artist": "Blancmange",
          "song": "Don't Tell Me"
        },
        {
          "artist": "Bryan Ferry",
          "song": "Kiss and Tell"
        },
        {
          "artist": "China Crisis",
          "song": "Working With Fire And Steel"
        },
        {
          "artist": "Culture Club",
          "song": "Miss Me Blind"
        },
        {
          "artist": "Daryl Hall & John Oates",
          "song": "Crime Pays"
        },
        {
          "artist": "Depeche Mode",
          "song": "People Are People"
        },
        {
          "artist": "Echo & the Bunnymen",
          "song": "Lips Like Sugar"
        },
        {
          "artist": "Elton John",
          "song": "Kiss The Bride"
        },
        {
          "artist": "Erasure",
          "song": "Sometimes"
        },
        {
          "artist": "Feargal Sharkey",
          "song": "A Good Heart"
        },
        {
          "artist": "Fine Young Cannibals",
          "song": "Good Thing"
        },
        {
          "artist": "Genesis",
          "song": "Land Of Confusion"
        },
        {
          "artist": "Howard Jones",
          "song": "Things Can Only Get Better"
        },
        {
          "artist": "Information Society",
          "song": "What's On Your Mind (Pure Energy)"
        },
        {
          "artist": "Joe Jackson",
          "song": "Steppin' Out"
        },
        {
          "artist": "Johnny Hates Jazz",
          "song": "Shattered Dreams"
        },
        {
          "artist": "Kenny Loggins",
          "song": "I'm Alright"
        },
        {
          "artist": "Living In A Box",
          "song": "Blow the House Down"
        },
        {
          "artist": "Matthew Wilder",
          "song": "Break My Stride"
        },
        {
          "artist": "Missing Persons",
          "song": "Words"
        },
        {
          "artist": "Naked Eyes",
          "song": "When The Lights Go Out"
        },
        {
          "artist": "New Order",
          "song": "Thieves Like Us"
        },
        {
          "artist": "Orchestral Manoeuvres in the Dark",
          "song": "If You Leave"
        },
        {
          "artist": "Prefab Sprout",
          "song": "Cars and Girls"
        },
        {
          "artist": "Propaganda",
          "song": "Duel (Bittersweet) The Third Side Face To Face"
        },
        {
          "artist": "Red 7",
          "song": "Heartbeat"
        },
        {
          "artist": "Robert Palmer",
          "song": "I Didn't Mean To Turn You On"
        },
        {
          "artist": "Rod Stewart",
          "song": "Infatuation"
        },
        {
          "artist": "Simple Minds",
          "song": "Alive and Kicking"
        },
        {
          "artist": "Simple Minds",
          "song": "Love Song"
        },
        {
          "artist": "Simply Red",
          "song": "Money's Too Tight (To Mention)"
        },
        {
          "artist": "Steve Winwood",
          "song": "Valerie"
        },
        {
          "artist": "Stevie Nicks",
          "song": "Wild Heart"
        },
        {
          "artist": "Sting",
          "song": "If You Love Somebody Set Them Free"
        },
        {
          "artist": "Talk Talk",
          "song": "Talk Talk"
        },
        {
          "artist": "Tears For Fears",
          "song": "Head Over Heels"
        },
        {
          "artist": "The Cars",
          "song": "You Might Think"
        },
        {
          "artist": "The Cure",
          "song": "Just Like Heaven"
        },
        {
          "artist": "The Motels",
          "song": "Suddenly Last Summer"
        },
        {
          "artist": "The Police",
          "song": "Walking On The Moon"
        },
        {
          "artist": "The Sisters Of Mercy",
          "song": "Lucretia My Reflection"
        },
        {
          "artist": "The Thompson Twins",
          "song": "Love On Your Side"
        },
        {
          "artist": "The The",
          "song": "This Is the Day"
        },
        {
          "artist": "Tina Turner",
          "song": "Steamy Windows"
        },
        {
          "artist": "Tina Turner",
          "song": "We Don't Need Another Hero (Thunderdome)"
        },
        {
          "artist": "Wang Chung",
          "song": "Everybody Have Fun Tonight"
        },
        {
          "artist": "Wax",
          "song": "Bridge To Your Heart"
        }
      ]
    },
    {
      "id": "stockyard",
      "title": "Stockyard FM · alternative and electronic-rock crossovers",
      "note": "Rock-related selections from the station hosted by The Dare and PinkPantheress. This is not the station’s entire dance/electronic playlist.",
      "tracks": [
        {
          "artist": "!!!",
          "song": "All U Writers"
        },
        {
          "artist": "!!! ft. Meah Pace",
          "song": "Off The Grid"
        },
        {
          "artist": "Justice, Tame Impala",
          "song": "One Night/All Night"
        },
        {
          "artist": "LCD Soundsystem",
          "song": "North American Scum"
        },
        {
          "artist": "Måneskin",
          "song": "I WANNA BE YOUR SLAVE"
        },
        {
          "artist": "Nation of Language",
          "song": "Across That Fine Line"
        },
        {
          "artist": "Wet Leg, The Dare",
          "song": "mangetout (The Dare Remix)"
        },
        {
          "artist": "HEALTH",
          "song": "NIGHTMARE"
        },
        {
          "artist": "The Dare",
          "song": "Interesting"
        }
      ]
    },
    {
      "id": "elsewhere",
      "title": "Elsewhere in the game · blues-rock and additional credits",
      "note": "Keith Richards is credited on Gloriana Blues Radio. Tony Joe White and the Kentucky Headhunters appear on Back Country Radio. Rockstar also credits Korn, Linkin Park and War outside the main station lists; their placement is not specified here.",
      "tracks": [
        {
          "artist": "Keith Richards",
          "song": "Bright Lights, Big City"
        },
        {
          "artist": "Tony Joe White",
          "song": "Polk Salad Annie"
        },
        {
          "artist": "The Kentucky Headhunters",
          "song": "Walk Softly On This Heart Of Mine"
        },
        {
          "artist": "War",
          "song": "Low Rider"
        },
        {
          "artist": "Korn",
          "song": "Freak On a Leash"
        },
        {
          "artist": "Linkin Park",
          "song": "In The End"
        }
      ]
    }
  ],
  "photo": {
    "src": "/images/news/gta-vi-rock-songs-title.png",
    "width": 1448,
    "height": 1086,
    "alt": "Grand Theft Auto mural with the headline Here Are All of the Rock Songs in Grand Theft Auto VI.",
    "caption": "Original photograph supplied by Scott Johnson. Headline overlay created for The Analog Replay. The mural features Grand Theft Auto artwork."
  },
  "source": {
    "name": "Rockstar Games · Official Grand Theft Auto VI music credits",
    "url": "https://www.rockstargames.com/VI/credits"
  },
  "references": [
    {
      "name": "Rock Cellar · Launch-day rock radio coverage",
      "url": "https://rockcellarmagazine.com/grand-theft-auto-vi-rock-songs-soundtrack-radio-stations/"
    },
    {
      "name": "Loudwire · Early rock and metal song report",
      "url": "https://loudwire.com/rock-metal-soundtrack-songs-grand-theft-auto-6/"
    },
    {
      "name": "ThePRP · Additional metal tracks and launch-day updates",
      "url": "https://www.theprp.com/2026/11/19/news/even-more-metal-songs-have-been-discovered-in-grand-theft-auto-vi/"
    }
  ]
},
{
  "id": "beatles-in-my-life-owen-cooper-video-2026",
  "artist": "The Beatles",
  "category": "Screen & Stage",
  "announcedOn": "2026-11-19",
  "dateLabel": "Released",
  "title": "The Beatles release new “In My Life” video starring Owen Cooper",
  "summary": "The Beatles released a new official video for “In My Life” on November 19, 2026. Starring Adolescence actor Owen Cooper, the film was shot in Liverpool and directed by Jessica Swale and Irina Alexiu. It accompanies the newly mixed and expanded edition of Rubber Soul, the 1965 album that originally included the song.\n\nThe story begins with a meeting in a Liverpool park in the 1940s and follows a ukulele as it passes through a family. Filming locations include the River Mersey, Royal Albert Dock and Strawberry Field. Scenes recall Abbey Road’s cover and George Harrison’s fall in A Hard Day’s Night.\n\nThe video uses the 2026 mix of the existing recording. Giles Martin and Sam Okell mixed the Rubber Soul Special Edition, which includes stereo and Dolby Atmos versions, the original mono mix, session recordings and demos. The release also includes the contemporary single “Day Tripper” and “We Can Work It Out.”\n\nWatch the official video using the link below.",
  "photo": {
    "src": "/images/news/beatles-press-conference-1965.jpg",
    "width": 585,
    "height": 418,
    "alt": "The Beatles seated together at a press conference in 1965.",
    "caption": "The Beatles at Metropolitan Stadium in Minnesota on August 21, 1965, the year Rubber Soul was released. Archive photograph, not a still from the new video. File supplied unchanged; the Commons version was previously cropped and color-corrected.",
    "credit": "Minnesota Historical Society",
    "url": "https://commons.wikimedia.org/wiki/File:Beatles_press_conference_1965.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "references": [
    {
      "name": "The Beatles · Watch the official “In My Life” video",
      "url": "https://www.youtube.com/watch?v=KePvp0-hcn0"
    }
  ],
  "source": {
    "name": "The Beatles · November 19 official announcement",
    "url": "https://www.thebeatles.com/my-life-official-music-video-starring-owen-cooper-out-now"
  }
},
{
  "id": "bruce-dickinson-psychogod-album-2027",
  "artist": "Bruce Dickinson",
  "category": "Releases",
  "announcedOn": "2026-11-18",
  "title": "Bruce Dickinson announces PsychoGod album and releases “Speaking in Tongues”",
  "summary": "Bruce Dickinson will release PsychoGod on March 12, 2027, through BMG. Announced November 18, the Iron Maiden singer’s eighth solo studio album follows 2024’s The Mandrake Project. Its first single, “Speaking in Tongues,” is available now, with a video co-directed by Dickinson and Leo Liberti.\n\nThe band recorded the album at Dave Grohl’s Studio 606 in California early in 2026, performing the songs together in the studio. Brendan Duffey produced and mixed the sessions. Dickinson’s lineup includes guitarists Chris Declercq and Philip Näslund, bassist Tanya O’Callaghan, keyboardist Mistheria and drummer Dave Moreno.\n\nGuests include Devin Townsend and Sepultura’s Andreas Kisser and Derrick Green. The 13-track album draws on literature and mythology; opening song “Necropolis” connects with the characters introduced in The Mandrake Project.\n\nBMG will issue PsychoGod on CD, double vinyl and digital platforms. A deluxe CD/Blu-ray edition includes a Dolby Atmos mix and three interconnected videos. Dickinson’s previously announced European solo dates run across summer and late 2027.",
  "photo": {
    "src": "/images/news/bruce-dickinson-paris-2024.jpg",
    "width": 960,
    "height": 1399,
    "alt": "Bruce Dickinson signing records at Gibert Joseph in Paris in March 2024.",
    "caption": "Bruce Dickinson at a Paris record signing on March 4, 2024. Archive photograph resized for display.",
    "credit": "ManoSolo13241324",
    "url": "https://commons.wikimedia.org/wiki/File:Bruce_Dickinson_2024.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "source": {
    "name": "Bruce Dickinson · November 18 album announcement",
    "url": "https://www.brucedickinsonhq.com/psychogod-the-brand-new-studio-album-coming-march-12-2027/"
  }
},
{
  "id": "steve-hackett-through-sea-flames-2027",
  "artist": "Steve Hackett",
  "category": "Releases",
  "announcedOn": "2026-11-17",
  "title": "Steve Hackett announces Through a Sea of Flames for February 2027",
  "summary": "Steve Hackett will release Through a Sea of Flames on February 26, 2027. The former Genesis guitarist announced the completed album on November 17, with preorders and a first preview of the new music expected December 9.\n\nMore than 20 musicians and other contributors took part in the project. Bruce Soord of The Pineapple Thief handled its Dolby Atmos mixes, the first for a Hackett solo album. The opening track, “The Sea Inside,” has already been performed during Hackett’s 2026 concerts.\n\nThe announcement follows The Roaring Waves, Hackett’s collaboration with Marillion guitarist Steve Rothery, released in August. Hackett is finishing his 2026 touring schedule in Italy; his Florence performance is being filmed and recorded for a separate future live release. He also has North American concerts scheduled for 2027.",
  "photo": {
    "src": "/images/news/steve-hackett-nuremberg-2024.jpg",
    "width": 1400,
    "height": 933,
    "alt": "Steve Hackett and his band performing on an outdoor stage in Nuremberg in July 2024.",
    "caption": "Steve Hackett and his band in Nuremberg on July 18, 2024. Original: “2024 Steve Hackett - by 2eight - 9SC4046.” Resized for display.",
    "credit": "Stefan Brending",
    "url": "https://commons.wikimedia.org/wiki/File:2024_Steve_Hackett_-_by_2eight_-_9SC4046.jpg",
    "license": "CC BY-SA 3.0 DE",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/"
  },
  "source": {
    "name": "Steve Hackett · Official album announcement",
    "url": "https://hackettsongs.com/news/through-a-sea-of-flames"
  }
},
{
  "id": "queen-thank-god-its-christmas-again-2026",
  "artist": "Queen",
  "category": "Releases",
  "announcedOn": "2026-11-16",
  "dateLabel": "Released",
  "title": "Queen revisit their Christmas single with Freddie Mercury’s original vocal",
  "summary": "Queen released “Thank God It’s Christmas… Again!” digitally on November 16, 2026. Brian May and Roger Taylor returned to the 1984 recording, keeping Freddie Mercury’s lead vocal and adding newly recorded guitar, live drums and backing vocals.\n\nQueen first released “Thank God It’s Christmas” in the UK on November 26, 1984, during a break in The Works tour. May and Taylor produced the new version with Joshua J. Macrae, Justin Shirley-Smith and Kris Fredriksson.\n\nQueen’s official store lists a limited seven-inch vinyl edition for December 18, 2026.",
  "spotifyAlbumId": "5uVEnSIzW6j6u4BOgRQcLs",
  "references": [
    {
      "name": "Queen Official Store · Seven-inch single",
      "url": "https://store.queenonline.com/products/thank-god-its-christmas-again"
    }
  ],
  "source": {
    "name": "Queen · November 16 release announcement",
    "url": "https://www.queenonline.com/news/press-release-thank-god-its-christmasagain"
  }
},
{
  "id": "megadeth-outbreak-north-america-2027",
  "artist": "Megadeth",
  "category": "Tours",
  "announcedOn": "2026-11-16",
  "title": "Megadeth add 42 North American farewell dates with Anthrax and Kerry King",
  "summary": "Megadeth announced a 42-date North American leg of their farewell tour on November 16. The Outbreak: Vaccination of the Nations tour opens May 14, 2027, in Albuquerque and ends September 30 in Spokane. Anthrax and Slayer guitarist Kerry King join as special guests.\n\nThe itinerary includes Los Angeles, Phoenix, Chicago, Toronto, New York and Atlanta, with a September 21 stop at Milwaukee’s BMO Pavilion. The new leg follows the January 2026 release of Megadeth’s self-titled final studio album.\n\nThe band’s Cyber Army presale starts November 17 at 10 a.m. local time. General ticket sales begin November 20 at 10 a.m. local time.",
  "source": {
    "name": "Megadeth · November 16 announcement",
    "url": "https://www.megadeth.com/blogs/news/outbreak-vaccination-of-the-nations-tour"
  },
  "references": [
    {
      "name": "BMO Pavilion · Full tour itinerary",
      "url": "https://www.bmopavilion.com/about/press-releases/2026/11/16/megadeth-september-21-at-bmo-pavilion/"
    }
  ],
  "photo": {
    "src": "/images/news/megadeth-wacken-2017.jpg",
    "width": 1400,
    "height": 931,
    "alt": "Megadeth at Wacken Open Air on August 4, 2017.",
    "caption": "Megadeth at Wacken Open Air on August 4, 2017. Archive photograph resized for display.",
    "credit": "Markus Felix / PushingPixels",
    "url": "https://commons.wikimedia.org/wiki/File:20170804_Wacken_Wacken_Open_Air_Megadeth_0073.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  }
},
{
  "id": "foo-fighters-take-cover-europe-2027",
  "artist": "Foo Fighters",
  "category": "Tours",
  "announcedOn": "2026-11-16",
  "title": "Foo Fighters add 2027 European dates, including two nights at Wembley",
  "summary": "Foo Fighters announced new European dates for their Take Cover World Tour on November 16. The run starts June 9, 2027, in Reykjavík and includes two nights at London’s Wembley Stadium on September 9 and 11. The band also plays Darlington on September 14 and Edinburgh’s Murrayfield on September 16. The closing date at Dublin’s Croke Park on September 18 is subject to licence.\n\nGarbage and Reclus.É are billed for the first Wembley show, with St. Vincent and Florence Road on the second. The Hives join several June dates. General sales for Dublin start November 20 at 10 a.m. local time, according to promoter MCD. The band’s tour page lists ticket details by venue.",
  "source": {
    "name": "Foo Fighters · Official tour dates",
    "url": "https://www.foofighters.com/tour-dates"
  },
  "references": [
    {
      "name": "Scottish Rugby · November 16 announcement",
      "url": "https://scottishrugby.org/news-and-features/foo-fighters-to-play-at-scottish-gas-murrayfield/"
    },
    {
      "name": "MCD · Dublin show and ticket details",
      "url": "https://www.mcd.ie/artists/foo-fighters/"
    }
  ],
  "photo": {
    "src": "/images/news/foo-fighters-berlin-2017.jpg",
    "width": 1400,
    "height": 789,
    "alt": "Foo Fighters at Lollapalooza Berlin on September 10, 2017.",
    "caption": "Foo Fighters at Lollapalooza Berlin on September 10, 2017. Archive photograph resized for display.",
    "credit": "Raph_PH",
    "url": "https://commons.wikimedia.org/wiki/File:FoosLollBerlin190917-18.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  }
},
{
  "id": "rock-hall-ceremony-2026-collins-idol",
  "artist": "Phil Collins & Billy Idol",
  "category": "Screen & Stage",
  "announcedOn": "2026-11-14",
  "dateLabel": "Ceremony",
  "title": "Phil Collins and Billy Idol take the spotlight at the 2026 Rock Hall induction",
  "summary": "Phil Collins accepted his solo induction into the Rock & Roll Hall of Fame on November 14, 2026, at the Peacock Theater in Los Angeles. Travis Barker of Blink-182 introduced Collins, then played drums as Cynthia Erivo sang “In the Air Tonight,” the opening track from Collins’s 1981 solo debut, Face Value. Collins had already entered the Hall with Genesis in 2010.\n\nGwen Stefani and Tony Kanal of No Doubt inducted Billy Idol and his longtime guitarist Steve Stevens. Idol and Stevens played “White Wedding,” and Stefani joined Idol to sing “Eyes Without a Face.”\n\nThe ceremony also honored Iron Maiden, Oasis and Joy Division/New Order in the performer category. The Rock Hall says the ceremony will debut on ABC and Disney+ in December.",
  "photo": {
    "src": "/images/news/phil-collins-travis-barker-rock-hall-2026.jpeg",
    "width": 495,
    "height": 619,
    "alt": "Travis Barker embraces Phil Collins onstage",
    "caption": "Phil Collins and Travis Barker at the 2026 Rock & Roll Hall of Fame induction in Los Angeles. Image supplied by Scott Johnson."
  },
  "references": [
    {
      "name": "Rock & Roll Hall of Fame · Class of 2026 and broadcast plans",
      "url": "https://rockhall.com/press-release/the-rock-roll-hall-of-fame-reveals-2026-inductees/"
    },
    {
      "name": "Peacock Theater · November 14 ceremony",
      "url": "https://www.peacocktheater.com/events/detail/rrhof111426"
    }
  ],
  "source": {
    "name": "Associated Press · Induction and performance recap",
    "url": "https://apnews.com/article/3171abbc75a9529119a39762fb8ddbd5"
  }
},
{
  "id": "u2-carnaval-de-luz-release-2026",
  "artist": "U2",
  "category": "Releases",
  "announcedOn": "2026-11-13",
  "dateLabel": "Released",
  "title": "U2 release Carnaval De Luz, featuring a duet with Dolly Parton",
  "summary": "U2 released Carnaval De Luz on November 13 through Island Records. First announced September 24, it is the band’s 16th studio album and their first album of new material in nine years.\n\nThe closing song, “Torn,” is a duet between Bono and Dolly Parton. U2 says Parton recorded her vocal in Nashville in June 2026 and describes it as her final recorded vocal performance. U2, Parton and Johnny McDaid co-wrote the song. Daniel Lanois plays pedal steel on the album track.\n\nA country version of “Torn,” credited to Kent Wells, was also released this week. Brian Eno contributed songwriting and synthesizers to three other songs on the album.",
  "photo": {
    "src": "/images/news/u2-brussels-2017.jpg",
    "width": 1280,
    "height": 673,
    "alt": "Larry Mullen Jr., The Edge, Bono and Adam Clayton performing together onstage",
    "caption": "U2 on the Joshua Tree tour in Brussels on August 1, 2017. Archive photograph resized for display.",
    "credit": "Remy",
    "url": "https://commons.wikimedia.org/wiki/File:U2_on_Joshua_Tree_Tour_2017_Brussels_8-1-17.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "references": [
    {
      "name": "U2 · September 24 album announcement and credits",
      "url": "https://www.u2.com/blogs/news/carnaval-de-luz-new-album-coming-in-november"
    }
  ],
  "source": {
    "name": "U2 · November 13 release announcement",
    "url": "https://www.u2.com/blogs/news/out-now-1"
  }
},
{
  "id": "ann-wilson-in-my-voice-digital-2026",
  "artist": "Ann Wilson",
  "category": "Screen & Stage",
  "announcedOn": "2026-11-11",
  "dateLabel": "Reported",
  "title": "Ann Wilson’s In My Voice documentary heads to digital platforms November 25",
  "summary": "Heart singer Ann Wilson’s documentary In My Voice is due on Amazon and Apple on November 25, 2026, according to Classic Rock’s November 11 interview. The film premiered in Seattle in May.\n\nDirected by Barbara Hall and narrated by Wilson, the film follows her from childhood through her career with Heart. It draws on home movies, journals, photographs and previously unseen band footage. Paul Stanley and Chappell Roan are among the artists featured.\n\nWilson told Classic Rock that she invited her sister and Heart bandmate Nancy to be interviewed. According to Ann, Nancy wanted to save her account for a documentary of her own.",
  "photo": {
    "src": "/images/news/ann-wilson-walk-of-fame-2012.jpg",
    "width": 631,
    "height": 794,
    "alt": "Ann Wilson at Heart’s Hollywood Walk of Fame ceremony",
    "caption": "Ann Wilson at Heart’s Hollywood Walk of Fame ceremony on September 25, 2012. Archive photograph.",
    "credit": "Angela George",
    "url": "https://commons.wikimedia.org/wiki/File:AnnWilsonHWOFSept2012.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "additionalPhotos": [
    {
      "src": "/images/news/heart-canary-foundation-2007.jpg",
      "width": 876,
      "height": 584,
      "alt": "Nancy and Ann Wilson performing with Heart",
      "caption": "Nancy and Ann Wilson performing at a Canary Foundation benefit on July 28, 2007. Archive photograph.",
      "credit": "Michael Sierra (Fatcat125)",
      "url": "https://commons.wikimedia.org/wiki/File:Heart-07-28-07.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  ],
  "references": [
    {
      "name": "Apple TV · Film listing",
      "url": "https://tv.apple.com/us/movie/ann-wilson-in-my-voice/umc.cmc.cn9wf4h9psjzs0y80ozvkxfn"
    }
  ],
  "source": {
    "name": "Classic Rock · November 11 Ann Wilson interview",
    "url": "https://www.loudersound.com/bands-artists/ann-wilson-why-sister-nancy-doesnt-appear-in-her-film"
  }
},
{
  "id": "mccartney-starr-vetsaid-2027",
  "artist": "Joe Walsh, Paul McCartney & Ringo Starr",
  "category": "Tours",
  "announcedOn": "2026-11-09",
  "title": "Paul McCartney and Ringo Starr to join Joe Walsh at VetsAid",
  "summary": "Paul McCartney and Ringo Starr will join Joe Walsh onstage at the tenth VetsAid benefit on January 29, 2027, at MGM Grand Garden Arena in Las Vegas. Walsh announced the lineup on November 9.\n\nThe two Beatles will appear during Walsh’s set. The Killers, The War on Drugs, St. Vincent and Lucius are each scheduled to play full sets. The concert will raise money to support veterans and their families.\n\nPublic ticket sales open through AXS on November 13 at 10 a.m. Pacific. The artist presale runs from November 11 at 10 a.m. Pacific through November 12 at 10 p.m. Pacific.",
  "tourDates": [
    {
      "date": "2027-01-29",
      "city": "Las Vegas, NV",
      "venue": "MGM Grand Garden Arena"
    }
  ],
  "tourHeading": "VetsAid 2027 benefit concert",
  "tourCheckedOn": "November 11, 2026",
  "tourUrl": "https://joewalsh.com/blogs/vetsaid-news/joe-walsh-friends-hit-the-jackpot-vetsaid-2027-lands-in-las-vegas-for-its-biggest-show-ever-hosting-the-10th-benefit-at-mgm-grand-garden-arena-friday-jan-29-2027",
  "source": {
    "name": "Joe Walsh · Official VetsAid announcement",
    "url": "https://joewalsh.com/blogs/vetsaid-news/joe-walsh-friends-hit-the-jackpot-vetsaid-2027-lands-in-las-vegas-for-its-biggest-show-ever-hosting-the-10th-benefit-at-mgm-grand-garden-arena-friday-jan-29-2027"
  },
  "references": [
    {
      "name": "AXS · Artist presale details",
      "url": "https://www.axs.com/events/1664475/joe-walsh-friends-present-vetsaid-tickets/promos/1226589"
    }
  ],
  "photo": {
    "src": "/images/news/mccartney-starr-2009.jpg",
    "width": 1400,
    "height": 1050,
    "alt": "Paul McCartney and Ringo Starr onstage with other musicians in 2009",
    "caption": "Paul McCartney, Ringo Starr and fellow performers on April 4, 2009. Archive photo resized for display.",
    "credit": "audreylynne",
    "url": "https://commons.wikimedia.org/wiki/File:Paul_mc_cartney,_ringo_starr_%26_friends.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "additionalPhotos": [
    {
      "src": "/images/news/joe-walsh-2019.jpg",
      "width": 628,
      "height": 767,
      "alt": "Joe Walsh at a microphone",
      "caption": "VetsAid founder Joe Walsh in a 2019 archive photo.",
      "credit": "drbaseball95",
      "url": "https://commons.wikimedia.org/wiki/File:Joe_Walsh_2019.jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
    }
  ]
},
{
  "id": "phil-collins-solo-rock-hall-2026",
  "artist": "Phil Collins",
  "category": "Screen & Stage",
  "announcedOn": "2026-11-09",
  "dateLabel": "Interview coverage",
  "title": "Phil Collins reflects on his solo Rock Hall induction",
  "summary": "Phil Collins said he was surprised to learn he was being considered for the Rock & Roll Hall of Fame as a solo artist. In a New York Times interview covered by Louder on November 9, he looked back on making Face Value, his 1981 solo debut, and how working without a clear sense of the rules gave him room to experiment.\n\nThe Hall announced Collins as a 2026 inductee in April. The solo honor follows his 2010 induction with Genesis and recognizes the career he began with Face Value, the album that introduced “In the Air Tonight.”\n\nThe induction ceremony is scheduled for November 14 at the Peacock Theater in Los Angeles. The Hall says the ceremony will debut on ABC and Disney+ in December.",
  "references": [
    {
      "name": "Rock & Roll Hall of Fame · Class of 2026 and ceremony details",
      "url": "https://rockhall.com/press-release/the-rock-roll-hall-of-fame-reveals-2026-inductees/"
    }
  ],
  "source": {
    "name": "Louder · November 9 interview coverage",
    "url": "https://www.loudersound.com/bands-artists/iphil-collins-on-rock-and-roll-hall-of-fame-induction-i-got-used-to-being-overlooked"
  },
  "photo": {
    "src": "/images/news/phil-collins-genesis-2007.jpg",
    "width": 1050,
    "height": 1400,
    "alt": "Phil Collins singing onstage with Genesis",
    "caption": "Phil Collins performing “In the Cage” with Genesis at Washington, D.C.’s Verizon Center on September 23, 2007. Archive photo resized for display.",
    "credit": "Andrew Bossi",
    "url": "https://commons.wikimedia.org/wiki/File:2433_-_Washington_DC_-_Verizon_Center_-_Genesis_-_In_the_Cage.JPG",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/"
  },
  "additionalPhotos": [
    {
      "src": "/images/news/phil-collins-drum-duet-2007.jpg",
      "width": 1400,
      "height": 1050,
      "alt": "Phil Collins and Chester Thompson playing a drum duet",
      "caption": "Collins and Chester Thompson performing a drum duet at the same Genesis concert. Archive photo resized for display.",
      "credit": "Andrew Bossi",
      "url": "https://commons.wikimedia.org/wiki/File:2494_-_Washington_DC_-_Verizon_Center_-_Genesis_-_Drum_Duet.JPG",
      "license": "CC BY-SA 2.5",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/"
    }
  ]
},
{
  "id": "tom-petty-origins-1971-1978",
  "artist": "Tom Petty & the Heartbreakers",
  "category": "Releases",
  "announcedOn": "2026-11-06",
  "dateLabel": "Released",
  "title": "Tom Petty’s Origins traces the road from Mudcrutch to the Heartbreakers",
  "summary": "Origins 1971–1978, released November 6 through UMe, follows Tom Petty’s early recordings through the formation of the Heartbreakers and their first two albums. The estate first announced the collection on September 16 as part of the band’s 50th anniversary.\n\nThe 51-track set opens with No Sleep Til L.A., a 12-track collection that starts with Mudcrutch. The box also includes the Heartbreakers’ self-titled debut, You’re Gonna Get It!, a 1977 Record Plant performance and a disc of rarities. Ryan Ulyate mixed the recordings from the original multitrack tapes.\n\nThe five-LP edition includes Blu-ray Audio and a DVD of the band’s 1978 appearance on the BBC’s Old Grey Whistle Test. No Sleep Til L.A. is also available separately.",
  "source": {
    "name": "Tom Petty Official · Box set contents and track listing",
    "url": "https://store.tompetty.com/products/tom-petty-and-the-heartbreakers-origins-1971-1978-5lp-deluxe"
  }
},
{
  "id": "pink-floyd-animals-50",
  "artist": "Pink Floyd",
  "category": "Releases",
  "announcedOn": "2026-11-05",
  "title": "Pink Floyd’s Animals turns 50 with rarities and a 1977 Oakland concert",
  "summary": "Pink Floyd announced Animals 50 on November 5. The anniversary edition arrives January 22, 2027, with a deluxe box that brings together the original 1977 album, James Guthrie’s 2018 remix and recordings from the band’s archive.\n\nThe rarities include early takes of “Sheep” and “Dogs” and a previously unheard Roger Waters track, “Young Nicholas Jon.” A separate pair of CDs in the deluxe box contains Reinhard Hohlwein’s audience recording of the May 9, 1977 concert at the Oakland Coliseum Arena. The Oakland recording is also included in the digital edition.\n\nA radio edit of “Sheep,” originally distributed for promotion in 1977, became commercially available with the announcement. The deluxe box also includes a book with previously unpublished photographs and accounts of the album artwork and tour.",
  "source": {
    "name": "Pink Floyd · Official Animals 50 announcement",
    "url": "https://www.pinkfloyd.com/pink-floyd-announce-animals-50/"
  }
},
{
  "id": "rush-sphere-elevate-from-norm-2027",
  "artist": "Rush",
  "category": "Tours",
  "announcedOn": "2026-11-05",
  "title": "Rush add five June concerts to their Las Vegas Sphere residency",
  "summary": "Rush have expanded their Elevate From The Norm residency at Sphere in Las Vegas to ten shows. The five additional dates, reported November 11, are June 15, 17, 19, 24 and 26, 2027. They join the five May concerts announced November 5.\n\nGeddy Lee said Rush plans to perform 2112 and Moving Pictures in full alongside other songs. The residency celebrates the band’s catalog and the late drummer and lyricist Neil Peart.\n\nGeneral ticket sales are scheduled to begin November 13 at 10 a.m. Pacific. See the venue and ticket listings for availability.",
  "tourDates": [
    {
      "date": "2027-05-21",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-05-23",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-05-26",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-05-28",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-05-30",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-06-15",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-06-17",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-06-19",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-06-24",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    },
    {
      "date": "2027-06-26",
      "city": "Las Vegas, NV",
      "venue": "Sphere"
    }
  ],
  "tourUrl": "https://thesphere.com/shows/rush",
  "tourHeading": "Elevate From The Norm · announced Sphere dates",
  "tourCheckedOn": "November 13, 2026",
  "photo": {
    "src": "/images/news/rush-sphere-2027.jpeg",
    "width": 631,
    "height": 721,
    "alt": "Rush Elevate From The Norm Sphere Las Vegas announcement graphic listing May 21, 23, 26, 28 and 30",
    "caption": "The original announcement graphic lists the five May 2027 shows. The complete schedule below includes the June additions. Graphic supplied by Scott Johnson."
  },
  "references": [
    {
      "name": "Rush · Official dates and ticket-sale schedule",
      "url": "https://www.rush.com/sphere/"
    },
    {
      "name": "Ticketmaster · May and June concert listings",
      "url": "https://www.ticketmaster.com/rush-tickets/artist/807344?venueId=189524"
    },
    {
      "name": "Louder · November 11 residency expansion",
      "url": "https://www.loudersound.com/bands-artists/rush-las-vegas-sphere"
    }
  ],
  "source": {
    "name": "Sphere Entertainment · November 5 announcement",
    "url": "https://www.sphereentertainmentco.com/rush-announces-five-date-elevate-from-the-norm-residency-at-sphere/"
  },
  "additionalPhotos": [
    {
      "src": "/images/news/rush-toronto-2010.jpg",
      "width": 1400,
      "height": 1050,
      "alt": "Alex Lifeson and Geddy Lee performing beside Neil Peart at his drum kit",
      "caption": "Rush at Toronto’s Air Canada Centre, July 17, 2010. Archive photograph featuring Neil Peart; not the 2027 performing lineup. Resized for display.",
      "credit": "Clalansingh",
      "url": "https://commons.wikimedia.org/wiki/File:Rush_all.JPG",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
    }
  ]
},
{
  "id": "ozzfest-three-countries-2027",
  "artist": "Ozzfest",
  "category": "Tours",
  "announcedOn": "2026-11-05",
  "title": "Ozzfest returns in 2027 with dates in Britain, California and Mexico",
  "summary": "Ozzfest has announced three festival dates for 2027, beginning July 10 at the National Bowl in Milton Keynes, England. The November 5 announcement also confirms September 11 at Glen Helen Amphitheater in San Bernardino, California, and September 18 at Estadio GNP Seguros in Mexico City.\n\nSharon Osbourne will curate the lineups, which have not yet been announced. The festival says artist announcements will follow in the coming months. No headliner or participating band should be treated as confirmed at this stage.\n\nThe return follows the death of co-founder Ozzy Osbourne in 2025. Sharon describes the festival as part of his continuing legacy. The Mexico City event will be Ozzfest’s first edition in that city.\n\nEarly Bat tickets are scheduled to go on sale November 6 at 10 a.m. in each event’s local time zone. The official Ozzfest announcement provides separate ticket links for Britain, the United States and Mexico.",
  "tourDates": [
    {
      "date": "2027-07-10",
      "city": "Milton Keynes, England",
      "venue": "The National Bowl"
    },
    {
      "date": "2027-09-11",
      "city": "San Bernardino, CA",
      "venue": "Glen Helen Amphitheater"
    },
    {
      "date": "2027-09-18",
      "city": "Mexico City, Mexico",
      "venue": "Estadio GNP Seguros"
    }
  ],
  "tourHeading": "Ozzfest 2027 · announced festival dates",
  "tourCheckedOn": "November 6, 2026",
  "tourUrl": "https://www.ozzfest.com/",
  "photo": {
    "src": "/images/news/ozzy-2007.jpg",
    "width": 1400,
    "height": 1047,
    "alt": "Ozzy Osbourne singing on a concert stage with his band behind him",
    "caption": "Ozzfest co-founder Ozzy Osbourne performing in Spain in 2007. Archive photograph; resized for display.",
    "credit": "joxeankoret",
    "url": "https://commons.wikimedia.org/wiki/File:Ozzy_Osbourne.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "source": {
    "name": "Ozzfest · Official November 5 announcement",
    "url": "https://www.ozzfest.com/news.html%3Fn_id=805.html"
  }
},
{
  "id": "songwriters-hall-of-fame-2027-nominees",
  "artist": "Blondie, America & ZZ Top",
  "category": "Screen & Stage",
  "announcedOn": "2026-11-05",
  "title": "Blondie, America and ZZ Top songwriters nominated for Songwriters Hall of Fame",
  "summary": "Debbie Harry and Chris Stein of Blondie, Gerry Beckley and Dewey Bunnell of America, and Billy Gibbons, Dusty Hill and Frank Beard of ZZ Top are on the Songwriters Hall of Fame’s 2027 ballot. The Hall announced the nominees on November 5, 2026. All three entries are in the performing songwriters category.\n\nThe Hall highlights “Heart of Glass” and “Rapture” from Blondie’s catalog, “A Horse with No Name” and “Sister Golden Hair” from America’s, and “La Grange” and “Sharp Dressed Man” from ZZ Top’s. The ballot also includes Jack White and a group nomination for WAR’s songwriters.\n\nEligible members have until December 14, 2026, to cast ballots. They can vote for up to three entries in each of the songwriter and performing songwriter categories. The Hall will honor the selected inductees at its 2027 gala in New York City.",
  "source": {
    "name": "Songwriters Hall of Fame · Official 2027 nominee list",
    "url": "https://www.songhall.org/news/songwriters-hall-of-fame-2027-nominees-for-induction-announced"
  }
},
{
  "id": "blackmores-night-30th-anniversary-2027",
  "artist": "Blackmore’s Night",
  "category": "Tours",
  "announcedOn": "2026-11-03",
  "title": "Blackmore’s Night announce six concerts for their 30th anniversary",
  "summary": "Ritchie Blackmore and Candice Night have announced a limited Blackmore’s Night tour for March 2027, marking 30 years since the folk-rock project began. The six-show itinerary covers New Jersey, New York and Connecticut.\n\nThe announcement follows the interruption of the band’s 2025 touring plans because of Blackmore’s health. In a statement at the time, the former Deep Purple and Rainbow guitarist described an episode of severe vertigo. The new dates announce a return to Blackmore’s Night concerts; they do not establish that his underlying health issues have resolved.\n\nThe announced run opens March 6 in Newton, New Jersey, and ends March 27 in Englewood. Stops include Port Washington, Norwalk, Woodstock and Riverhead. The Englewood ticket listing confirms March 27, 2027, at Bergen Performing Arts Center.\n\nThe schedule below follows the March 2027 itinerary reported with the anniversary announcement. The band’s current tour page contains inconsistent year, month and ticket-sale labels. Fans should open the individual ticket links and confirm details with the venue before purchasing or making travel plans.",
  "tourHeading": "Announced March 2027 anniversary dates",
  "tourCheckedOn": "November 5, 2026",
  "tourUrl": "https://www.blackmoresnight.com/tour",
  "tourDates": [
    {
      "date": "2027-03-06",
      "city": "Newton, NJ",
      "venue": "Newton Theatre"
    },
    {
      "date": "2027-03-11",
      "city": "Port Washington, NY",
      "venue": "Landmark on Main Street"
    },
    {
      "date": "2027-03-13",
      "city": "Norwalk, CT",
      "venue": "District Music Hall"
    },
    {
      "date": "2027-03-19",
      "city": "Woodstock, NY",
      "venue": "Bearsville Theater"
    },
    {
      "date": "2027-03-21",
      "city": "Riverhead, NY",
      "venue": "Suffolk Theater"
    },
    {
      "date": "2027-03-27",
      "city": "Englewood, NJ",
      "venue": "Bergen Performing Arts Center"
    }
  ],
  "photo": {
    "src": "/images/news/blackmores-night-tarrytown-2012.jpg",
    "width": 1400,
    "height": 933,
    "alt": "Candice Night singing beside Ritchie Blackmore and other Blackmore’s Night musicians on a blue-lit stage",
    "caption": "Blackmore’s Night at Tarrytown Music Hall, October 25, 2012. Archive photograph; resized for display.",
    "credit": "Nsoveiko",
    "url": "https://commons.wikimedia.org/wiki/File:Blackmore%27s_Night_in_2012.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "references": [
    {
      "name": "Blackmore’s Night · Official tour and ticket links",
      "url": "https://www.blackmoresnight.com/tour"
    },
    {
      "name": "Ticketmaster · Bergen Performing Arts Center, March 27, 2027",
      "url": "https://www.ticketmaster.com/event/00006561A74C6256"
    }
  ],
  "source": {
    "name": "Guitar Player · Anniversary announcement and itinerary",
    "url": "https://www.guitarplayer.com/guitarists/ritchie-blackmore-s-night-tour-2027"
  }
},
{
  "id": "scorpions-love-peace-rock-roll-2027",
  "artist": "Scorpions",
  "category": "Tours",
  "announcedOn": "2026-11-02",
  "title": "Scorpions announce 2027 Love, Peace & Rock ’N’ Roll tour",
  "summary": "Scorpions have announced their Love, Peace & Rock ’N’ Roll tour for 2027, with a European run from April 29 through July 18. The schedule includes four concerts in Ireland and the United Kingdom, alongside dates across mainland Europe.\n\nThe band’s November 2 announcement gives Rock Zone Community members early ticket access beginning Wednesday, November 4, at 11 a.m. Central European Time. General sales for the newly announced shows begin November 6, but local times and arrangements differ. Fans should use the ticket links on the band’s official tour page for their chosen concert.\n\nThe European dates follow the planned German cinema release of the band’s biographical film Wind of Change on January 28, 2027. An international release date has not been formally announced.\n\nThe schedule below covers the European run. The official calendar also lists Mexico concerts and a Las Vegas residency later in 2027; those appear separately from this April–July itinerary.",
  "tourHeading": "2027 European concert dates",
  "tourCheckedOn": "November 4, 2026",
  "tourUrl": "https://www.the-scorpions.com/tour/",
  "tourDates": [
    {
      "date": "2027-04-29",
      "city": "Barcelona, Spain",
      "venue": "Palau Sant Jordi"
    },
    {
      "date": "2027-05-02",
      "city": "Coruña, Spain",
      "venue": "Coliseum"
    },
    {
      "date": "2027-05-05",
      "city": "Bilbao, Spain",
      "venue": "Bizkaia Arena"
    },
    {
      "date": "2027-05-08",
      "city": "Madrid, Spain",
      "venue": "Movistar Arena"
    },
    {
      "date": "2027-05-12",
      "city": "Stuttgart, Germany",
      "venue": "Schleyer-Halle"
    },
    {
      "date": "2027-05-15",
      "city": "Dortmund, Germany",
      "venue": "Westfalenhalle"
    },
    {
      "date": "2027-05-19",
      "city": "Frankfurt, Germany",
      "venue": "Festhalle"
    },
    {
      "date": "2027-05-22",
      "city": "Munich, Germany",
      "venue": "Olympiahalle"
    },
    {
      "date": "2027-06-03",
      "city": "Kraków, Poland",
      "venue": "Tauron Arena"
    },
    {
      "date": "2027-06-06",
      "city": "Vilnius, Lithuania",
      "venue": "Arena Vilnius"
    },
    {
      "date": "2027-06-09",
      "city": "Prague, Czech Republic",
      "venue": "O2 Arena"
    },
    {
      "date": "2027-06-12",
      "city": "Zagreb, Croatia",
      "venue": "Arena Zagreb"
    },
    {
      "date": "2027-06-15",
      "city": "Vienna, Austria",
      "venue": "Stadthalle"
    },
    {
      "date": "2027-06-17",
      "city": "Zürich, Switzerland",
      "venue": "Hallenstadion"
    },
    {
      "date": "2027-06-20",
      "city": "Rotterdam, Netherlands",
      "venue": "Ahoy"
    },
    {
      "date": "2027-06-23",
      "city": "Rättvik, Sweden",
      "venue": "Dalhalla"
    },
    {
      "date": "2027-06-26",
      "city": "Oslo, Norway",
      "venue": "Tons of Rock"
    },
    {
      "date": "2027-06-30",
      "city": "Dublin, Ireland",
      "venue": "3Arena"
    },
    {
      "date": "2027-07-03",
      "city": "Glasgow, UK",
      "venue": "OVO Hydro"
    },
    {
      "date": "2027-07-06",
      "city": "London, UK",
      "venue": "The O2"
    },
    {
      "date": "2027-07-09",
      "city": "Manchester, UK",
      "venue": "Co-op Live"
    },
    {
      "date": "2027-07-12",
      "city": "Paris, France",
      "venue": "Accor Arena"
    },
    {
      "date": "2027-07-15",
      "city": "Nîmes, France",
      "venue": "Arènes de Nîmes"
    },
    {
      "date": "2027-07-18",
      "city": "Milano, Italy",
      "venue": "Unipol Arena"
    }
  ],
  "photo": {
    "src": "/images/news/scorpions-barcelona-2015.jpg",
    "width": 934,
    "height": 494,
    "alt": "Scorpions performing together on a red-lit concert stage",
    "caption": "Scorpions at Rock Fest Barcelona, July 23, 2015. Archive photograph featuring the lineup of that period; image unchanged.",
    "credit": "dr_zoidberg",
    "url": "https://commons.wikimedia.org/wiki/File:Scorpions_2015.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "references": [
    {
      "name": "Scorpions · Official tour calendar",
      "url": "https://www.the-scorpions.com/tour/"
    },
    {
      "name": "Classic Rock · Tour and film release reporting",
      "url": "https://www.loudersound.com/bands-artists/concerts-shows/scorpions-love-peace-and-rocknroll-european-tour"
    }
  ],
  "source": {
    "name": "Scorpions · Official November 2 announcement",
    "url": "https://www.the-scorpions.com/love-peace-rock-n-roll-tour-2027/"
  }
},
{
  "id": "deep-purple-europe-uk-postponement-november-2026",
  "artist": "Deep Purple",
  "category": "Tours",
  "announcedOn": "2026-11-02",
  "title": "Deep Purple postpone the rest of their European and UK tour",
  "summary": "Deep Purple have postponed the remainder of their European and UK tour after Ian Gillan’s recent medical emergency. In a November 2 statement, the singer said doctors and management had advised against continuing because of serious medical risks.\n\nGillan said the problem arose while he was in Leipzig and required urgent hospital attention. He had hoped to receive clearance to finish the tour, but said that was no longer possible. The statement does not identify his diagnosis or give a return date.\n\nThe band and its team are working to reschedule the affected concerts. Tickets already purchased will remain valid for replacement dates. No revised schedule was included in the announcement.\n\nThis expands the October 31 postponement of the Leipzig and Hamburg shows. The new statement covers the remaining European and UK run; it does not announce the cancellation of every future Deep Purple concert. Fans should follow their venue and the band for rescheduling information.",
  "photo": {
    "src": "/images/news/ian-gillan-lieder-am-see-2022.jpg",
    "width": 1280,
    "height": 853,
    "alt": "Ian Gillan singing into a microphone during an outdoor concert",
    "caption": "Ian Gillan at Lieder am See, July 16, 2022. Archive concert photograph; unrelated to the current medical emergency. Resized Wikimedia thumbnail.",
    "credit": "Stefan Brending (2eight)",
    "url": "https://commons.wikimedia.org/wiki/File:2022_Lieder_am_See_-_Deep_Purple_-_Ian_Gillan_-_by_2eight_-_9SC6654.jpg",
    "license": "CC BY-SA 3.0 DE",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en"
  },
  "source": {
    "name": "Deep Purple · November 2 official statement",
    "url": "https://deep-purple.com/important-message-from-ian-gillan-and-deep-purple/"
  }
},
{
  "id": "aerosmith-hollywood-bowl-november-1-2026",
  "artist": "Aerosmith",
  "category": "Screen & Stage",
  "announcedOn": "2026-11-02",
  "dateLabel": "Reported · show November 1",
  "title": "Aerosmith reunite with Run-DMC at their second Hollywood Bowl show",
  "summary": "Aerosmith completed their second California, Dream On concert at the Hollywood Bowl on November 1, 2026, with Run-DMC joining them for “Walk This Way.” Joey Kramer returned for that performance, alongside drummer John Douglas.\n\nDouglas played the main Aerosmith set, which added “Come Together” to the selections heard on October 29. The band opened with “Toys in the Attic” and finished with “Train Kept A-Rollin’.”\n\nThe guest performances also changed. Marcus King, Jerry Cantrell, Mike Inez, Richie Kotzen, Tom Morello, Lzzy Hale, Grace Potter and Pat Monahan appeared during the tribute portion. Heart, Billy Idol and Steve Stevens returned, as did the Black Crowes and Guns N’ Roses.\n\nGuns N’ Roses performed “Mama Kin,” “S.O.S. (Too Bad),” “Rats in the Cellar” and “Sick as a Dog,” followed by “Sweet Child O’ Mine” and “Nightrain.” Heart included “Janie’s Got a Gun” and “Barracuda.”\n\nSteven Tyler’s remarks left the possibility of further appearances open. The two Hollywood Bowl shows do not, however, confirm another Aerosmith tour. The running order below covers Aerosmith’s own seven-song set, rather than every guest performance.",
  "photo": {
    "src": "/images/news/aerosmith-hollywood-bowl-2026.jpg",
    "width": 1280,
    "height": 720,
    "alt": "Aerosmith’s winged logo above the Hollywood Bowl stage, illuminated with colorful projections and concert lights",
    "caption": "Hollywood Bowl photograph supplied by Scott Johnson for our October 29 coverage. Archive image from the earlier show, not the November 1 performance."
  },
  "setlistHeading": "November 1 · Aerosmith’s main set",
  "setlistNote": "Reported by Guitar World and Classic Rock. John Douglas played drums throughout; Joey Kramer and Run-DMC also joined Walk This Way. Guest tribute sets are excluded from this table.",
  "setlist": [
    {
      "song": "Toys in the Attic",
      "performer": "Aerosmith, with John Douglas on drums"
    },
    {
      "song": "Back in the Saddle",
      "performer": "Aerosmith, with John Douglas on drums"
    },
    {
      "song": "Sweet Emotion",
      "performer": "Aerosmith, with John Douglas on drums"
    },
    {
      "song": "Dream On",
      "performer": "Aerosmith, with John Douglas on drums"
    },
    {
      "song": "Come Together",
      "performer": "Aerosmith, with John Douglas on drums"
    },
    {
      "song": "Walk This Way",
      "performer": "Aerosmith + Run-DMC; Joey Kramer and John Douglas on drums"
    },
    {
      "song": "Train Kept A-Rollin’",
      "performer": "Aerosmith, with John Douglas on drums"
    }
  ],
  "references": [
    {
      "name": "Classic Rock · Second-night report and full guest running order",
      "url": "https://www.loudersound.com/bands-artists/aerosmith-dream-on-hollywood-bowl-night-two"
    },
    {
      "name": "Hollywood Bowl · November 1 event",
      "url": "https://www.hollywoodbowl.com/events/instances/5fzv6ejs/2026-11-01/aerosmith-and-friends"
    }
  ],
  "source": {
    "name": "Guitar World · November 1 concert report",
    "url": "https://www.guitarworld.com/artists/concerts-gigs-tours/aerosmith-and-friends-california-dream-on-night-two"
  }
},
{
  "id": "journey-neal-schon-long-goodbye-2026",
  "artist": "Journey",
  "category": "Tours",
  "announcedOn": "2026-11-02",
  "dateLabel": "Reported",
  "title": "Neal Schon says Journey’s farewell feels more like “The Long Goodbye”",
  "summary": "Neal Schon says Journey’s time on the road has brought the band closer together and left him open about what comes next. In a Facebook message to fans, the guitarist described the group’s Final Frontier farewell as increasingly feeling like “The Long Goodbye.”\n\nSchon said the band had completed 110 shows in 2026 and had been playing two-and-a-half-hour Evening with Journey performances, which he described as their longest shows. He credited the audiences’ support with strengthening the musicians’ relationships, both personally and musically. Those show totals and performance lengths are Schon’s account in the message.\n\nThe post thanks fans for continuing to attend and sing along, and says the band will let its connection with those audiences help guide its next steps. It does not specify new concert dates, announce a formal tour-name change or set a revised retirement date.\n\nSchon had already raised the possibility of an extended farewell in a CNN interview broadcast in October. Discussing the Final Frontier name, he said he would not be surprised if the tour became a long goodbye.\n\nJourney previously added 40 North American dates to the tour in a May 12 announcement. That announcement scheduled the fall run from September 12 in Los Angeles through November 28 at San Francisco’s Chase Center. The current lineup comprises Schon, Jonathan Cain, Arnel Pineda, Deen Castronovo, Todd Jensen and Jason Derlatka.\n\nFor now, Schon’s message expresses a willingness to keep the future open. Fans should look to Journey’s official channels for any confirmed additions or changes.",
  "photo": {
    "src": "/images/news/journey-its-not-over.jpg",
    "width": 1258,
    "height": 1600,
    "alt": "Journey graphic reading It’s Not Over, with a winged scarab and the names of the six band members",
    "caption": "Journey “It’s Not Over” graphic supplied by Scott Johnson. The wording on the image is not a confirmed announcement of additional tour dates."
  },
  "references": [
    {
      "name": "CNN · October interview with Journey",
      "url": "https://transcripts.cnn.com/show/cnr/date/2026-10-26/segment/17"
    },
    {
      "name": "Prudential Center · May 12 tour extension announcement",
      "url": "https://www.prucenter.com/news/journey-extends-the-final-frontier-tour-40-additional-north-american-dates-announced-for-fall-2026"
    }
  ],
  "source": {
    "name": "Journey · Official website",
    "url": "https://www.journeymusic.com/"
  }
},
{
  "id": "robert-plant-root-branch-2027",
  "artist": "Robert Plant & Saving Grace",
  "category": "Tours",
  "announcedOn": "2026-11-02",
  "title": "Robert Plant and Saving Grace announce summer 2027 Root & Branch shows",
  "summary": "Robert Plant and Saving Grace have announced an England and Ireland run for June 2027. The Root & Branch tour follows the group’s 2025 album Saving Grace and the recent digital release of the All That Glitters… EP.\n\nPlant performs with vocalist Suzi Dian and a band working in folk, blues and roots music. Lincoln Castle has confirmed a June 24 show with Kate Rusby and Seth Lakeman as special guests. General ticket sales for the new run begin Friday, November 6, at 10 a.m. local time; presale arrangements vary by event.\n\nThe schedule below lists four dates supported by venue, promoter or Ticketmaster listings. Scarborough is also included in the tour announcement, but published sources disagree over its date. Its date is omitted here pending clarification. Ticketmaster lists Halifax’s Piece Hall concert on June 27.",
  "tourHeading": "2027 dates checked against event listings",
  "tourCheckedOn": "November 2, 2026",
  "tourUrl": "https://www.robertplant.com/",
  "tourDates": [
    {
      "date": "2027-06-19",
      "city": "London, England",
      "venue": "Hampton Court Palace Festival"
    },
    {
      "date": "2027-06-24",
      "city": "Lincoln, England",
      "venue": "Lincoln Castle"
    },
    {
      "date": "2027-06-27",
      "city": "Halifax, England",
      "venue": "The Piece Hall"
    },
    {
      "date": "2027-06-29",
      "city": "Dublin, Ireland",
      "venue": "Trinity College Summer Series"
    }
  ],
  "source": {
    "name": "Lincolnshire County Council · Official show announcement",
    "url": "https://www.lincolnshire.gov.uk/news/article/3013/robert-plant-saving-grace-announce-summer-2027-root-branch-tour"
  },
  "references": [
    {
      "name": "Ticketmaster · Halifax, June 27",
      "url": "https://www.ticketmaster.co.uk/robert-plant-halifax-27-06-2027/event/35006548A0AE3FE6"
    },
    {
      "name": "MCD · Dublin and tour announcement",
      "url": "https://www.mcd.ie/artists/robert-plant"
    }
  ],
  "photo": {
    "src": "/images/news/plant-saving-grace.jpg",
    "width": 1400,
    "height": 787,
    "alt": "Robert Plant singing into a microphone onstage",
    "caption": "Robert Plant performing with Saving Grace at Leas Cliff Hall, Folkestone, April 10, 2022. Archive photograph; resized for display.",
    "credit": "Raph_PH",
    "url": "https://commons.wikimedia.org/wiki/File:Robert_Plant_(2022).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  }
},
{
  "id": "ozzy-sabbath-back-beginning-home-release-2026",
  "artist": "Ozzy Osbourne & Black Sabbath",
  "category": "Screen & Stage",
  "announcedOn": "2026-10-28",
  "title": "Ozzy Osbourne and Black Sabbath farewell film and soundtrack arrive December 11",
  "summary": "Ozzy Osbourne & Black Sabbath: Back to the Beginning will receive home-video and soundtrack releases on December 11, 2026, following its October 28 cinema release. The announcement lists 4K Ultra HD, Blu-ray, CD, vinyl and digital formats, with different combinations available by edition.\n\nThe film documents the July 5, 2025 concert at Villa Park in Birmingham. Osbourne performed with his solo band and reunited with Tony Iommi, Geezer Butler and Bill Ward for Black Sabbath’s farewell. It was Osbourne’s final performance; he died 17 days later.\n\nThe concert film runs approximately three and a half hours and includes selected performances and collaborations from the event. Buyers should check the contents of their chosen edition rather than assume every package contains the entire day’s music.\n\nAn expanded deluxe box is scheduled for April 2027, separately from the December releases. Its announced extras include a bonus Blu-ray collecting 35 Osbourne and Black Sabbath songs and covers performed by special guests. An advance performance of “Mr. Crowley” was released with the October 28 announcement.",
  "source": {
    "name": "Ozzy Osbourne · Official release announcement",
    "url": "https://www.ozzy.com/archives/news/ozzy-osbourne-black-sabbath-back-to-the-beginning"
  },
  "photo": {
    "src": "/images/news/ozzy-2007.jpg",
    "width": 1400,
    "height": 1047,
    "alt": "Ozzy Osbourne singing on a concert stage with his band behind him",
    "caption": "Ozzy Osbourne performing in Spain in 2007. Archive photograph, not the 2025 farewell concert. Resized for display.",
    "credit": "joxeankoret",
    "url": "https://commons.wikimedia.org/wiki/File:Ozzy_Osbourne.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  }
},
{
  "id": "duran-duran-halloween-o2-2026",
  "artist": "Duran Duran",
  "category": "Screen & Stage",
  "announcedOn": "2026-11-01",
  "dateLabel": "Show: October 31, 2026",
  "title": "Duran Duran bring Danse Macabre to London for a Halloween night of hits and covers",
  "summary": "Duran Duran brought their Danse Macabre Halloween Party to The O2 in London on October 31, 2026, combining familiar singles with darker selections and covers. It was the first London edition of the themed show and the final British date of their autumn arena tour.\n\nThe tradition began with a Halloween concert at the Wynn Theatre in Las Vegas in 2022. That performance inspired the 2023 album Danse Macabre, and subsequent Halloween shows took the concept to Madison Square Garden and Manchester’s Co-op Live. For London, the band had encouraged fans to arrive in costume and promised a set extending beyond the usual hits.\n\nThe fan-maintained setlist.fm report lists 24 live numbers, opening with “Friends of Mine” and ending with an encore of “The Wild Boys” and “Rio.” It records first Duran Duran performances of “Pet Sematary” and “Heads Will Roll,” with Rachael O’Connor taking the lead vocal on the Ramones song alongside Anna Ross.\n\nThe reported running order is below. It is a community-submitted account rather than an official band-issued setlist; performance details may be revised as further reports become available.",
  "setlistHeading": "October 31, 2026 · reported London setlist",
  "setlistNote": "Duran Duran throughout; cover credits and featured vocals are noted. Playback introductions are excluded. The final two songs form the encore. Checked November 1 against setlist.fm.",
  "setlist": [
    {
      "song": "Friends of Mine",
      "performer": "Duran Duran"
    },
    {
      "song": "A View to a Kill",
      "performer": "Duran Duran"
    },
    {
      "song": "Hungry Like the Wolf",
      "performer": "Duran Duran"
    },
    {
      "song": "Danse Macabre",
      "performer": "Duran Duran"
    },
    {
      "song": "Union of the Snake",
      "performer": "Duran Duran"
    },
    {
      "song": "Evil Woman",
      "performer": "ELO cover"
    },
    {
      "song": "Lonely in Your Nightmare / Super Freak",
      "performer": "Duran Duran"
    },
    {
      "song": "The Reflex",
      "performer": "Duran Duran"
    },
    {
      "song": "Spellbound",
      "performer": "Siouxsie and the Banshees cover"
    },
    {
      "song": "Pet Sematary",
      "performer": "Ramones cover; Rachael O’Connor lead vocal, with Anna Ross"
    },
    {
      "song": "Only in Dreams",
      "performer": "Duran Duran"
    },
    {
      "song": "Winter Marches On",
      "performer": "Duran Duran"
    },
    {
      "song": "Confession in the Afterlife",
      "performer": "Duran Duran"
    },
    {
      "song": "New Moon on Monday",
      "performer": "Duran Duran"
    },
    {
      "song": "Paint It Black",
      "performer": "Rolling Stones cover"
    },
    {
      "song": "Supernature",
      "performer": "Cerrone cover"
    },
    {
      "song": "Notorious",
      "performer": "Duran Duran"
    },
    {
      "song": "Free to Love",
      "performer": "Duran Duran"
    },
    {
      "song": "Heads Will Roll",
      "performer": "Yeah Yeah Yeahs cover"
    },
    {
      "song": "Planet Earth",
      "performer": "Duran Duran"
    },
    {
      "song": "White Lines (Don’t Don’t Do It)",
      "performer": "Grandmaster Melle Mel cover"
    },
    {
      "song": "Girls on Film / Psycho Killer",
      "performer": "Duran Duran"
    },
    {
      "song": "The Wild Boys",
      "performer": "Encore"
    },
    {
      "song": "Rio",
      "performer": "Encore"
    }
  ],
  "references": [
    {
      "name": "Duran Duran · Official Halloween show announcement (July 6, 2026)",
      "url": "https://duranduran.com/2026/duran-duran-announce-exclusive-halloween-show-for-uk-arena-tour-2026/"
    },
    {
      "name": "setlist.fm · The O2, October 31, 2026 (fan-maintained)",
      "url": "https://www.setlist.fm/setlist/duran-duran/2026/the-o2-arena-london-england-2b739452.html"
    }
  ],
  "source": {
    "name": "Duran Duran · Official show background",
    "url": "https://duranduran.com/2026/duran-duran-announce-exclusive-halloween-show-for-uk-arena-tour-2026/"
  },
  "photo": {
    "src": "/images/news/duran-duran-halloween-band.jpg",
    "width": 1600,
    "height": 1194,
    "alt": "Duran Duran performing in theatrical costumes in front of a large video backdrop",
    "caption": "Duran Duran onstage in Halloween costumes."
  },
  "additionalPhotos": [
    {
      "src": "/images/news/duran-duran-halloween-singer.jpg",
      "width": 1600,
      "height": 1194,
      "alt": "A singer in gold face paint and an ornate coat amid stage smoke",
      "caption": "Gold face paint and theatrical stage effects."
    },
    {
      "src": "/images/news/duran-duran-halloween-keyboards.jpg",
      "width": 1600,
      "height": 1188,
      "alt": "A costumed keyboard player surrounded by keyboards covered in decorative cobwebs",
      "caption": "Cobweb-covered keyboards add to the Halloween setting."
    },
    {
      "src": "/images/news/duran-duran-halloween-portrait.jpg",
      "width": 1600,
      "height": 1261,
      "alt": "Black-and-white group portrait of Duran Duran in Halloween costumes",
      "caption": "Duran Duran in a Halloween group portrait."
    },
    {
      "src": "/images/news/duran-duran-halloween-stage.jpg",
      "width": 1600,
      "height": 1143,
      "alt": "Duran Duran performing in pale costumes beneath a large horror-themed stage image",
      "caption": "Halloween imagery fills the stage backdrop."
    }
  ]
},
{
  "id": "deep-purple-gillan-german-shows-2026",
  "artist": "Deep Purple",
  "category": "Tours",
  "announcedOn": "2026-10-31",
  "title": "Deep Purple postpone German shows after Ian Gillan is hospitalized",
  "summary": "Update, November 2: Deep Purple have since postponed the rest of their European and UK tour on medical advice. See the band’s November 2 statement for the expanded postponement. Tickets remain valid for rescheduled dates.\n\nDeep Purple have postponed two German concerts after a medical emergency involving singer Ian Gillan led to his hospitalization. The band announced the news on October 31, 2026, ahead of that evening’s scheduled performance in Leipzig.\n\nThe affected concerts are October 31 at the QI Arena in Leipzig and November 1 at the Sporthalle in Hamburg. In its official statement, the group said it was unable to perform those shows as scheduled and acknowledged the short notice for fans.\n\nThe band and its team are working to find replacement dates for both concerts. Tickets already purchased will remain valid for the rescheduled performances. No replacement dates were included in the announcement.",
  "photo": {
    "src": "/images/news/ian-gillan-lieder-am-see-2022.jpg",
    "width": 1280,
    "height": 853,
    "alt": "Ian Gillan singing into a microphone during an outdoor concert",
    "caption": "Ian Gillan at Lieder am See, July 16, 2022. Archive concert photograph; unrelated to the current medical emergency. Resized Wikimedia thumbnail.",
    "credit": "Stefan Brending (2eight)",
    "url": "https://commons.wikimedia.org/wiki/File:2022_Lieder_am_See_-_Deep_Purple_-_Ian_Gillan_-_by_2eight_-_9SC6654.jpg",
    "license": "CC BY-SA 3.0 DE",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en"
  },
  "additionalPhotos": [
    {
      "src": "/images/news/deep-purple-hellfest-2017.jpg",
      "width": 1280,
      "height": 720,
      "alt": "Deep Purple performing together on a festival stage",
      "caption": "Deep Purple at Hellfest on June 16, 2017, including Steve Morse. Archive photograph featuring an earlier lineup. Resized Wikimedia thumbnail.",
      "credit": "Selbymay",
      "url": "https://commons.wikimedia.org/wiki/File:Hellfest2017DeepPurple_07.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "source": {
    "name": "Deep Purple · Official October 31 statement",
    "url": "https://deep-purple.com/announcement-october-31-2026/"
  },
  "references": [
    {
      "name": "November 2 · Expanded European and UK postponement",
      "url": "https://deep-purple.com/important-message-from-ian-gillan-and-deep-purple/"
    }
  ]
},
{
  "id": "u2-europe-2027-tour",
  "artist": "U2",
  "category": "Tours",
  "announcedOn": "2026-10-29",
  "title": "U2 add 12 UK and European stadium shows for 2027",
  "summary": "U2 have announced the UK and European leg of The Greatest Show on Earth World Tour, with Wolf Alice supporting all 12 concerts. The run opens April 26, 2027, in Stockholm and concludes July 6 in Milan.\n\nBono, The Edge, Adam Clayton and Larry Mullen Jr. will perform material from across the band’s catalog. The concerts accompany Carnaval De Luz, due November 13, 2026, and follow the previously announced Latin American dates.\n\nU2.com subscriber presales begin November 2 at 10 a.m. local time. The separate artist presale starts November 5, with registration closing November 1 at 10:59 p.m. GMT. Lisbon is excluded from that artist presale. General sales begin November 6 at 10 a.m. local time.\n\nThe schedule below lists the newly announced UK and European shows. Additional North American dates are expected, but were not included in this announcement.",
  "tourDates": [
    {
      "date": "2027-04-26",
      "city": "Stockholm, Sweden",
      "venue": "Strawberry Arena"
    },
    {
      "date": "2027-04-28",
      "city": "Stockholm, Sweden",
      "venue": "Strawberry Arena"
    },
    {
      "date": "2027-05-05",
      "city": "Paris, France",
      "venue": "Stade de France"
    },
    {
      "date": "2027-05-08",
      "city": "Paris, France",
      "venue": "Stade de France"
    },
    {
      "date": "2027-05-27",
      "city": "Lisbon, Portugal",
      "venue": "Estadio da Luz"
    },
    {
      "date": "2027-06-05",
      "city": "Amsterdam, Netherlands",
      "venue": "Johan Cruijff ArenA"
    },
    {
      "date": "2027-06-06",
      "city": "Amsterdam, Netherlands",
      "venue": "Johan Cruijff ArenA"
    },
    {
      "date": "2027-06-18",
      "city": "London, United Kingdom",
      "venue": "Tottenham Hotspur Stadium"
    },
    {
      "date": "2027-06-19",
      "city": "London, United Kingdom",
      "venue": "Tottenham Hotspur Stadium"
    },
    {
      "date": "2027-06-30",
      "city": "Berlin, Germany",
      "venue": "Olympiastadion"
    },
    {
      "date": "2027-07-05",
      "city": "Milan, Italy",
      "venue": "Stadio San Siro"
    },
    {
      "date": "2027-07-06",
      "city": "Milan, Italy",
      "venue": "Stadio San Siro"
    }
  ],
  "tourHeading": "UK and Europe · announced 2027 concerts",
  "tourUrl": "https://www.u2.com/pages/tours",
  "tourCheckedOn": "October 31, 2026",
  "photo": {
    "src": "/images/news/u2-brussels-2017.jpg",
    "width": 1280,
    "height": 673,
    "alt": "Larry Mullen Jr., The Edge, Bono and Adam Clayton performing together onstage",
    "caption": "U2 in Brussels, August 1, 2017, on the Joshua Tree tour. Archive photo; not a 2027 tour image. Resized Wikimedia thumbnail.",
    "credit": "Remy",
    "url": "https://commons.wikimedia.org/wiki/File:U2_on_Joshua_Tree_Tour_2017_Brussels_8-1-17.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "additionalPhotos": [
    {
      "src": "/images/news/u2-arlington-2017.jpg",
      "width": 1280,
      "height": 853,
      "alt": "U2’s illuminated Joshua Tree stage and a packed stadium audience",
      "caption": "U2 at AT&T Stadium in Arlington, Texas, May 26, 2017. Archive stadium view; not the staging for the forthcoming tour. Resized Wikimedia thumbnail.",
      "credit": "Francois Mulder",
      "url": "https://commons.wikimedia.org/wiki/File:U2_Joshua_Tree_Tour_2017_in_Dallas_on_May_26,_2017.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "source": {
    "name": "Live Nation · Official October 29 announcement",
    "url": "https://news.livenationentertainment.com/news/u2-announces-u-k-europe-tour-dates-for-carnaval-de-luz-presents-the-greatest-show-on-earth-world-tour-2027"
  }
},
{
  "id": "triumph-cancel-remaining-2026-tour",
  "artist": "Triumph",
  "category": "Tours",
  "announcedOn": "2026-10-30",
  "title": "Triumph cancel remaining 2026 Reloaded tour dates over medical circumstances",
  "summary": "Triumph have canceled the remaining 2026 dates of their Rock & Roll Machine Reloaded tour, interrupting the second leg of the band’s 50th-anniversary return to the road. The announcement came October 30, less than three weeks before the concerts were due to begin November 17 in Grand Rapids, Michigan.\n\nIn a statement shared through the band’s social media accounts, Triumph cited “sudden and unexpected medical circumstances affecting the band.” The group said the situation prevents rehearsals and means the shows cannot go ahead as planned. It apologized for the short notice and the disappointment to fans.\n\nThe announcement does not identify the affected member or describe the medical issue. It does offer an encouraging update: the band says the outlook is positive and it intends to return to the stage as soon as possible. No return date or replacement schedule was included.\n\nFor ticket holders, the instructions are straightforward. Refunds for the affected concerts will be issued automatically through the original point of purchase; fans do not need to submit a request to start the process. Anyone with questions about an order should contact the ticket provider used for that purchase.\n\nThe fall concerts were intended to continue a comeback that had already brought Triumph back to North American stages in the spring. The planned lineup paired Rik Emmett and Gil Moore with guitarist Phil X, bassist Todd Kerns and drummer Brent Fitz—the same five musicians listed on the band’s official tour website.\n\nFor listeners who grew up with “Lay It on the Line,” “Magic Power” and “Fight the Good Fight,” the Reloaded shows offered another opportunity to hear those songs on an arena stage. The cancellation puts that return on hold, with future plans awaiting an update from the band.",
  "photo": {
    "src": "/images/news/triumph-reloaded-band.webp",
    "width": 1200,
    "height": 675,
    "alt": "Triumph’s expanded touring lineup posing onstage in front of a cheering audience",
    "caption": "Triumph’s expanded touring lineup. Archive image supplied by Scott; not a photograph of the cancellation announcement."
  },
  "companionPhoto": {
    "src": "/images/news/triumph-classic-trio.webp",
    "width": 780,
    "height": 520,
    "alt": "Three longtime members of Triumph acknowledging an audience under warm stage lights",
    "caption": "Triumph’s classic trio. Archive image supplied by Scott."
  },
  "references": [
    {
      "name": "Consequence · October 30 cancellation report and band statement",
      "url": "https://concerts.consequence.net/articles/triumph-cancel-fall-tour"
    },
    {
      "name": "Triumph · official lineup and tour updates",
      "url": "https://triumphmusic.com/"
    }
  ],
  "source": {
    "name": "Blabbermouth · October 30, 2026 · band statement reproduced",
    "url": "https://blabbermouth.net/news/triumph-cancels-leg-two-of-2026-rock-roll-machine-reloaded-u-s-tour-due-to-sudden-and-unexpected-medical-circumstances"
  }
},
{
  "id": "aerosmith-hollywood-bowl-october-29-2026",
  "photo": {
  "src": "/images/news/aerosmith-hollywood-bowl-2026.jpg",
  "width": 1280,
  "height": 720,
  "alt": "Aerosmith’s winged logo above the Hollywood Bowl stage, illuminated with colorful projections and concert lights",
  "caption": "The Hollywood Bowl stage at California, Dream On: Aerosmith & Friends. Image supplied by Scott."
},
  "artist": "Aerosmith & Friends",
  "category": "Screen & Stage",
  "announcedOn": "2026-10-30",
  "dateLabel": "Reported",
  "title": "Aerosmith return to the Hollywood Bowl: the songs, the guests and Joey Kramer’s finale",
  "summary": "Aerosmith returned to the concert stage at the Hollywood Bowl on Thursday, October 29, 2026, closing the first California, Dream On: Aerosmith & Friends show with six songs. Before Steven Tyler and his bandmates appeared, guest performers worked through a much wider selection of the group’s catalog.\n\nThe format gave the evening two distinct parts: a tribute performed by other artists, followed by Aerosmith’s own set. Sully Erna, Warren Haynes, Billy Idol, Sammy Hagar, Heart and Eric Church took turns before longer appearances by the Black Crowes and Guns N’ Roses. The guests did more than revisit the biggest singles. The reported selections included “Make It,” “Lord of the Thighs” and “Write Me a Letter,” alongside later radio favorites.\n\nThe Black Crowes played five songs associated with Aerosmith and Joe Perry, while Guns N’ Roses opened with three Aerosmith covers—“Nobody’s Fault,” “Last Child” and “Seasons of Wither”—before adding their own “Welcome to the Jungle” and “Paradise City.”\n\nLiv Tyler and Alicia Silverstone introduced Aerosmith. Dave Grohl joined Steven Tyler, Joe Perry, Brad Whitford and Tom Hamilton on drums as they opened with “Toys in the Attic,” then moved through “Back in the Saddle,” “Sweet Emotion” and “Dream On.” Johnny Depp joined the guitar lineup for “Train Kept A-Rollin’.”\n\nFor the closing “Walk This Way,” founding drummer Joey Kramer took over the kit. The appearance brought the five longtime members together for the finale, after Grohl had handled the preceding five songs.\n\nThe concert followed the interruption of Aerosmith’s Peace Out farewell tour in September 2023 and the band’s 2024 retirement from touring after Tyler’s vocal injury. These Hollywood Bowl appearances were announced as two special nights, with a second show scheduled for November 1; they were not an announcement of a new full tour.",
  "setlist": [
    {
      "song": "Make It",
      "performer": "Sully Erna"
    },
    {
      "song": "Lightning Strikes",
      "performer": "Sully Erna"
    },
    {
      "song": "Lord of the Thighs",
      "performer": "Warren Haynes"
    },
    {
      "song": "Walkin’ the Dog",
      "performer": "Warren Haynes"
    },
    {
      "song": "Livin’ on the Edge",
      "performer": "Billy Idol with Steve Stevens"
    },
    {
      "song": "Draw the Line",
      "performer": "Sammy Hagar"
    },
    {
      "song": "Helter Skelter",
      "performer": "Sammy Hagar"
    },
    {
      "song": "Never Loved a Girl",
      "performer": "Heart"
    },
    {
      "song": "Janie’s Got a Gun",
      "performer": "Heart"
    },
    {
      "song": "Rag Doll",
      "performer": "Eric Church"
    },
    {
      "song": "I Don’t Want to Miss a Thing",
      "performer": "Eric Church"
    },
    {
      "song": "Let the Music Do the Talking",
      "performer": "The Black Crowes"
    },
    {
      "song": "Write Me a Letter",
      "performer": "The Black Crowes"
    },
    {
      "song": "Combination",
      "performer": "The Black Crowes"
    },
    {
      "song": "No More No More",
      "performer": "The Black Crowes"
    },
    {
      "song": "Chip Away the Stone",
      "performer": "The Black Crowes"
    },
    {
      "song": "Nobody’s Fault",
      "performer": "Guns N’ Roses"
    },
    {
      "song": "Last Child",
      "performer": "Guns N’ Roses"
    },
    {
      "song": "Seasons of Wither",
      "performer": "Guns N’ Roses"
    },
    {
      "song": "Welcome to the Jungle",
      "performer": "Guns N’ Roses"
    },
    {
      "song": "Paradise City",
      "performer": "Guns N’ Roses"
    },
    {
      "song": "Toys in the Attic",
      "performer": "Aerosmith · Dave Grohl on drums"
    },
    {
      "song": "Back in the Saddle",
      "performer": "Aerosmith · Dave Grohl on drums"
    },
    {
      "song": "Sweet Emotion",
      "performer": "Aerosmith · Dave Grohl on drums"
    },
    {
      "song": "Dream On",
      "performer": "Aerosmith · Dave Grohl on drums"
    },
    {
      "song": "Train Kept A-Rollin’",
      "performer": "Aerosmith with Johnny Depp · Dave Grohl on drums"
    },
    {
      "song": "Walk This Way",
      "performer": "Aerosmith · Joey Kramer on drums"
    }
  ],
  "setlistNote": "Reported live-song running order for October 29, checked October 30, 2026. Rows 1–21 are guest performances; Aerosmith’s six-song set begins at row 22. Credits identify the featured act or guest, not a verified list of every backing musician. Playback music is excluded. The full running order comes from the fan-maintained Aerosmith Setlists archive; the Black Crowes, Guns N’ Roses and Aerosmith portions were cross-checked against their separate setlist.fm entries and concert reports.",
  "references": [
    {
      "name": "Full running order · Aerosmith Setlists (fan-maintained)",
      "url": "https://www.aerosmithsetlists.com/setlist/202610290/2026-10-29-hollywood"
    },
    {
      "name": "Aerosmith concert report · Loudwire",
      "url": "https://loudwire.com/aerosmith-first-show-hollywood-bowl-setlist/"
    },
    {
      "name": "The Black Crowes · setlist.fm",
      "url": "https://www.setlist.fm/setlist/the-black-crowes/2026/hollywood-bowl-los-angeles-ca-b7cbd7e.html"
    },
    {
      "name": "Guns N’ Roses · setlist.fm",
      "url": "https://www.setlist.fm/setlist/guns-n-roses/2026/hollywood-bowl-los-angeles-ca-2b7cb4ce.html"
    },
    {
      "name": "Aerosmith · setlist.fm",
      "url": "https://www.setlist.fm/setlist/aerosmith/2026/hollywood-bowl-los-angeles-ca-4b7f5b4a.html"
    }
  ],
  "source": {
    "name": "Ultimate Classic Rock · October 30 concert report",
    "url": "https://ultimateclassicrock.com/aerosmith-hollywood-bowl-concert-videos-set-list/"
  }
},
{
  "id": "cheap-trick-2027-concert-cancellations",
  "artist": "Cheap Trick",
  "category": "Tours",
  "announcedOn": "2026-10-28",
  "dateLabel": "Reported",
  "title": "Cheap Trick cancel scheduled 2027 shows as band takes touring break",
  "summary": "Cheap Trick’s scheduled 2027 concerts have been canceled as the band prepares to take time away from performing, according to venue announcements reported by Pollstar on October 28. The 2027 dates had also been removed from the band’s website, while its remaining November 2026 shows were still listed.\n\nSuncoast Charities for Children, organizer of Sarasota’s Thunder by the Bay Music & Motors Festival, said the band’s agency had informed it of a break of undetermined length. The February festival appearance will no longer take place. Harrah’s Cherokee Casino Resort also announced that its scheduled Cheap Trick show had been canceled.\n\nNo return date has been announced. The reports describe a pause in touring, rather than a farewell announcement. Fans holding tickets should consult their venue and ticket seller for cancellation notices and refund instructions.\n\nThe November 2026 All Washed Up dates remain a separate part of the schedule. As of the reports, that run was set to begin November 5 in Fort Wayne, Indiana, and finish November 22 in Detroit. Check current venue listings before making travel plans.",
  "photo": {
    "src": "/images/news/cheap-trick-marysville-2009.jpg",
    "width": 1280,
    "height": 960,
    "alt": "Members of Cheap Trick performing onstage",
    "caption": "Rick Nielsen, Bun E. Carlos and Robin Zander performing in Marysville, California, September 3, 2009. Archive photo featuring an earlier lineup. Resized Wikimedia thumbnail.",
    "credit": "Nick Ares",
    "url": "https://commons.wikimedia.org/wiki/File:Cheap-trick.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "source": {
    "name": "Pollstar · October 28, 2026",
    "url": "https://news.pollstar.com/2026/10/28/cheap-trick-to-take-time-off-cancels-2027-tour-dates/"
  }
},
{
  "id": "bruce-dickinson-psychogod-tour-2027",
  "artist": "Bruce Dickinson",
  "category": "Tours",
  "announcedOn": "2026-10-27",
  "title": "Bruce Dickinson announces 2027 PsychoGod solo tour",
  "summary": "Bruce Dickinson will take his solo band across the UK and Europe in 2027 on the PsychoGod Tour. Announced October 27, the schedule combines summer concerts and festival appearances with a longer run in November and December.\n\nThe Iron Maiden singer says the performances will feature new material alongside favorites and less frequently heard songs from across his solo career. He will be joined by guitarists Chris Declercq and Philip Näslund, bassist Tanya O’Callaghan, drummer Dave Moreno and keyboardist Mistheria. Swedish band Evergrey will support the November–December dates.\n\nThe itinerary begins June 14 at Belfast’s Ulster Hall and ends December 10 at L’Olympia in Paris. Festival entries below show the event’s full date range, as listed in the announcement; Dickinson’s individual performance days have not been specified there.\n\nGeneral ticket sales begin October 30, 2026, at 10 a.m. GMT. Presale access opened October 28. Use the official tour page for tickets and any schedule changes.",
  "tourDates": [
    {
      "date": "2027-06-14",
      "city": "Belfast, UK",
      "venue": "Ulster Hall"
    },
    {
      "date": "2027-06-16",
      "city": "Dublin, Ireland",
      "venue": "The Academy"
    },
    {
      "date": "2027-06-22",
      "city": "Milan, Italy",
      "venue": "Alcatraz"
    },
    {
      "date": "2027-06-23",
      "city": "Zurich, Switzerland",
      "venue": "Volkshaus"
    },
    {
      "date": "2027-06-25",
      "city": "Zagreb, Croatia",
      "venue": "SRC Salata"
    },
    {
      "date": "2027-06-26",
      "city": "Belgrade, Serbia",
      "venue": "Luka Beograd"
    },
    {
      "date": "2027-06-28",
      "city": "Sofia, Bulgaria",
      "venue": "Vidas Art Arena"
    },
    {
      "date": "2027-06-29",
      "city": "Istanbul, Türkiye",
      "venue": "Bonus Parkorman"
    },
    {
      "date": "2027-07-02",
      "city": "Cartagena, Spain",
      "venue": "Rock Imperium · festival dates July 2–4; performance day TBA",
      "dateLabel": "Jul 2–4, 2027"
    },
    {
      "date": "2027-07-07",
      "city": "Luxembourg City, Luxembourg",
      "venue": "Den Atelier"
    },
    {
      "date": "2027-07-07",
      "city": "Ballenstedt, Germany",
      "venue": "Rockharz · festival dates July 7–10; performance day TBA",
      "dateLabel": "Jul 7–10, 2027"
    },
    {
      "date": "2027-07-08",
      "city": "Vizovice, Czechia",
      "venue": "Masters of Rock · festival dates July 8–11; performance day TBA",
      "dateLabel": "Jul 8–11, 2027"
    },
    {
      "date": "2027-11-10",
      "city": "Warsaw, Poland",
      "venue": "Stodola"
    },
    {
      "date": "2027-11-12",
      "city": "Helsinki, Finland",
      "venue": "Black Box Jäähalli"
    },
    {
      "date": "2027-11-14",
      "city": "Stockholm, Sweden",
      "venue": "Annexet"
    },
    {
      "date": "2027-11-16",
      "city": "Oslo, Norway",
      "venue": "Sentrum Scene"
    },
    {
      "date": "2027-11-17",
      "city": "Copenhagen, Denmark",
      "venue": "Store Vega"
    },
    {
      "date": "2027-11-19",
      "city": "Hamburg, Germany",
      "venue": "Inselpark Arena"
    },
    {
      "date": "2027-11-20",
      "city": "Berlin, Germany",
      "venue": "UberEats Music Hall"
    },
    {
      "date": "2027-11-22",
      "city": "Munich, Germany",
      "venue": "Zenith"
    },
    {
      "date": "2027-11-24",
      "city": "Düsseldorf, Germany",
      "venue": "Mitsubishi Electric Halle"
    },
    {
      "date": "2027-11-25",
      "city": "Amsterdam, Netherlands",
      "venue": "AFAS Live"
    },
    {
      "date": "2027-11-27",
      "city": "Lincoln, UK",
      "venue": "The Engine Shed"
    },
    {
      "date": "2027-11-28",
      "city": "Glasgow, UK",
      "venue": "O2 Academy"
    },
    {
      "date": "2027-11-30",
      "city": "Manchester, UK",
      "venue": "O2 Apollo"
    },
    {
      "date": "2027-12-01",
      "city": "Bristol, UK",
      "venue": "O2 Academy"
    },
    {
      "date": "2027-12-03",
      "city": "London, UK",
      "venue": "Eventim Apollo"
    },
    {
      "date": "2027-12-04",
      "city": "Birmingham, UK",
      "venue": "O2 Academy"
    },
    {
      "date": "2027-12-07",
      "city": "Lyon, France",
      "venue": "Le Radiant-Bellevue"
    },
    {
      "date": "2027-12-08",
      "city": "Toulouse, France",
      "venue": "Le Bikini"
    },
    {
      "date": "2027-12-10",
      "city": "Paris, France",
      "venue": "L’Olympia"
    }
  ],
  "tourHeading": "PsychoGod Tour · announced 2027 schedule",
  "tourCheckedOn": "October 29, 2026",
  "tourUrl": "https://www.brucedickinsonhq.com/bruce-announces-psychogod-tour-2027/",
  "photo": {
    "src": "/images/news/bruce-dickinson-paris-2024.jpg",
    "width": 960,
    "height": 1399,
    "alt": "Bruce Dickinson at a record signing with Iron Maiden and solo albums in front of him",
    "caption": "Bruce Dickinson at a signing at Gibert Joseph in Paris on March 4, 2024. Archive photo; not a 2027 tour image. Resized Wikimedia thumbnail.",
    "credit": "ManoSolo13241324",
    "url": "https://commons.wikimedia.org/wiki/File:Bruce_Dickinson_2024.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "source": {
    "name": "Bruce Dickinson HQ · Official October 27 announcement",
    "url": "https://www.brucedickinsonhq.com/bruce-announces-psychogod-tour-2027/"
  }
},
{
  "id": "kiss-end-of-the-road-documentary-2026",
  "artist": "Kiss",
  "category": "Screen & Stage",
  "announcedOn": "2026-10-27",
  "dateLabel": "Reported",
  "title": "Kiss announce farewell-tour documentary for November 19",
  "summary": "Kiss will revisit their final tour in Kiss: End of the Road, a documentary directed by DJ Viola. The film will premiere through a special livestream on KissOnline.com on November 19, 2026.\n\nThe documentary follows the work and relationships behind the farewell shows, including the band’s final performances at Madison Square Garden in New York. The tour began in Vancouver on January 31, 2019, and concluded at the Garden on December 2, 2023, after 250 concerts.\n\nThe announcement promises access to the preparations, disagreements and emotions surrounding the closing run. Paul Stanley and Gene Simmons describe it as a chance to experience those shows from inside the band, rather than only from the audience. A trailer is available with the announcement.\n\nFans can check KissOnline.com for the livestream arrangements and further viewing details.",
  "photo": {
    "src": "/images/news/kiss-gene-simmons-o2-2019.jpg",
    "width": 1280,
    "height": 720,
    "alt": "Gene Simmons singing and playing bass in Kiss makeup and stage armor",
    "caption": "Gene Simmons at London’s O2 on July 11, 2019, during Kiss’s End of the Road tour. Archive concert photo; not a documentary still. Resized Wikimedia thumbnail.",
    "credit": "Raph_PH",
    "url": "https://commons.wikimedia.org/wiki/File:KissO2110719_(48692469608).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "Classic Rock · October 27, 2026",
    "url": "https://www.loudersound.com/bands-artists/kiss-announce-end-of-the-road-documentary"
  }
},
{
  "id": "lita-ford-dracula-2026",
  "artist": "Lita Ford",
  "category": "Releases",
  "announcedOn": "2026-10-27",
  "title": "Lita Ford releases “Dracula” single and video ahead of Halloween",
  "summary": "Lita Ford has released “Dracula,” a new single accompanied by an official music video. Arriving on October 27, 2026, it is her first release since signing with Frontiers Music Srl and offers a preview of more music expected in 2027.\n\nGary Hoey produced the track, returning to a collaboration that included Ford’s 2012 album Living Like a Runaway. Ford and Hoey perform on the recording alongside drummer Bobby Rock. The song uses its vampire theme to explore attraction, danger and control, with slide guitar adding to the atmosphere.\n\nFord’s previous album, Time Capsule, arrived in 2016 and collected earlier unreleased recordings. “Dracula” puts the focus back on new material from the former Runaways guitarist, whose solo catalog includes “Kiss Me Deadly” and “Close My Eyes Forever.”\n\nThe release also arrives ahead of Halloween-weekend shows in Las Vegas on October 30 and Rancho Mirage, California, on October 31. The official video is included in Classic Rock’s report.",
  "photo": {
    "src": "/images/news/lita-ford-2009.jpg",
    "width": 960,
    "height": 1280,
    "alt": "Lita Ford playing a black electric guitar onstage",
    "caption": "Lita Ford performing on June 27, 2009. Archive concert photo; not a still from “Dracula.” Resized Wikimedia thumbnail of an enhanced photograph.",
    "credit": "Shadowgate; enhancement by Bojars",
    "url": "https://commons.wikimedia.org/wiki/File:Lita_Ford.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "Classic Rock · October 27, 2026",
    "url": "https://www.loudersound.com/music/tracks-singles/lita-ford-dracula"
  }
},
{
  "id": "donnie-iris-remembering-2026",
  "companionPhoto": {"src": "/images/news/donnie-iris-love-is-like-a-rock.jpg", "width": 600, "height": 595, "alt": "Young Donnie Iris on the blue Love Is Like a Rock single sleeve", "caption": "Donnie Iris on the sleeve of “Love Is Like a Rock,” backed with “Agnes.” MCA Records artwork; image supplied by Scott."},
  "artist": "Donnie Iris",
  "category": "Remembering",
  "announcedOn": "2026-10-26",
  "dateLabel": "Reported",
  "title": "Remembering Donnie Iris, the voice behind “Ah! Leah!” and “Love Is Like a Rock”",
  "summary": "Donnie Iris, whose career stretched from the Jaggerz to Donnie Iris and the Cruisers, died on October 26, 2026, at 83. Concert promoter Rich Engler confirmed the news, according to Pittsburgh station WPXI.\n\nFor many rock listeners, Iris’s voice is inseparable from “Ah! Leah!” and “Love Is Like a Rock.” “My Girl” was another of his familiar hits. Before his success with the Cruisers, he had reached a national audience with the Jaggerz and “The Rapper,” and later spent time in Wild Cherry.\n\nHis performing career continued for decades, with a devoted following around Pittsburgh. After cancer treatment, he returned to the stage in March 2024. His final concert was September 28, 2026, at the opening of Citizens Live at the Wylie in Pittsburgh. He announced his retirement in October, citing health issues.\n\nThose last appearances closed a career that connected several generations of listeners—from fans who first heard the Jaggerz to those who discovered him through the Cruisers’ early-1980s records.",
  "photo": {
    "src": "/images/news/donnie-iris-south-park-2011.jpg",
    "width": 960,
    "height": 720,
    "alt": "Donnie Iris holding a microphone during an outdoor concert",
    "caption": "Donnie Iris performing at South Park near Pittsburgh on August 26, 2011. Archive concert photograph.",
    "credit": "Comic Book Runner",
    "url": "https://commons.wikimedia.org/wiki/File:Donnie_Iris_South_Park.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "source": {
    "name": "WPXI · October 26, 2026",
    "url": "https://www.wpxi.com/news/local/pittsburgh-area-music-legend-donnie-iris-dies-83/ILIA3QG46ZEVTBPYZ56D5MXA6A/"
  }
},
{
  "id": "santana-planet-of-free-will-2027",
  "artist": "Santana",
  "category": "Tours",
  "announcedOn": "2026-10-26",
  "title": "Santana announce 13 European dates for 2027’s Planet of Free Will tour",
  "summary": "Santana have announced the Planet of Free Will Global Tour 2027, with 13 European concerts scheduled from June 30 through July 31. The itinerary begins at London’s O2 and ends at Kaivopuisto Blues in Helsinki, with arena and outdoor appearances across ten countries.\n\nThe October 26 announcement says the performances will draw on more than five decades of music, including the Abraxas and Supernatural eras.\n\nFan presales begin October 27, with most tickets going on general sale October 30. Paris has a later general sale, on November 20. Pordenone, Lucca and Helsinki were already on sale when the itinerary was announced. Check the official tour links for local sale times and availability.",
  "tourDates": [
    {
      "date": "2027-06-30",
      "city": "London, United Kingdom",
      "venue": "The O2"
    },
    {
      "date": "2027-07-07",
      "city": "Paris, France",
      "venue": "Accor Arena"
    },
    {
      "date": "2027-07-08",
      "city": "Kestenholz, Switzerland",
      "venue": "Festival St. Peter at Sunset"
    },
    {
      "date": "2027-07-10",
      "city": "Mönchengladbach, Germany",
      "venue": "SparkassenPark"
    },
    {
      "date": "2027-07-14",
      "city": "Wiesbaden, Germany",
      "venue": "Brita Arena"
    },
    {
      "date": "2027-07-17",
      "city": "Pordenone, Italy",
      "venue": "Pordenone Capitale italiana della Cultura 2027"
    },
    {
      "date": "2027-07-18",
      "city": "Lucca, Italy",
      "venue": "Lucca Summer Festival"
    },
    {
      "date": "2027-07-21",
      "city": "Klam, Austria",
      "venue": "Burg Clam"
    },
    {
      "date": "2027-07-22",
      "city": "Slavkov u Brna, Czech Republic",
      "venue": "Zámecká zahrada"
    },
    {
      "date": "2027-07-24",
      "city": "Krakow, Poland",
      "venue": "TAURON Arena Krakow"
    },
    {
      "date": "2027-07-25",
      "city": "Halle, Germany",
      "venue": "Freilichtbuehne Peissnitz"
    },
    {
      "date": "2027-07-28",
      "city": "Oslo, Norway",
      "venue": "Oslo Spektrum"
    },
    {
      "date": "2027-07-31",
      "city": "Helsinki, Finland",
      "venue": "Kaivopuisto Blues"
    }
  ],
  "tourUrl": "https://santana.com/news/santana-announces-planet-of-free-will-global-tour-2027/",
  "tourHeading": "Announced European concerts · 2027",
  "tourCheckedOn": "October 27, 2026",
  "source": {
    "name": "Santana · Official October 26 announcement",
    "url": "https://santana.com/news/santana-announces-planet-of-free-will-global-tour-2027/"
  }
},
{
  "id": "deep-purple-splat-video-2026",
  "artist": "Deep Purple",
  "category": "Releases",
  "announcedOn": "2026-10-23",
  "dateLabel": "Reported",
  "title": "Deep Purple release performance video for “Splat!”",
  "summary": "Deep Purple have released a performance video for “Splat!,” the title track of their July 2026 studio album. The song follows singles “Arrogant Boy,” “Diablo,” and “Guilt Trippin’.”\n\nThe video arrives during the band’s European tour, ahead of November concerts in the United Kingdom. The UK run includes Newcastle, Glasgow, Birmingham, Manchester, and two London shows. Classic Rock’s report includes the official video and the tour itinerary.",
  "photo": {
    "src": "/images/news/deep-purple-hellfest-2017.jpg",
    "width": 1280,
    "height": 720,
    "alt": "Deep Purple performing together on a festival stage",
    "caption": "Deep Purple at Hellfest, June 16, 2017, including Steve Morse. Archive photo; not a still from the new video. Wikimedia thumbnail resized from the original.",
    "credit": "Selbymay",
    "url": "https://commons.wikimedia.org/wiki/File:Hellfest2017DeepPurple_07.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "source": {
    "name": "Classic Rock · October 23, 2026",
    "url": "https://www.loudersound.com/bands-artists/deep-purple-splat-video"
  }
},
{
  "id": "fleetwood-mac-the-chain-documentary",
  "artist": "Fleetwood Mac",
  "category": "Screen & Stage",
  "announcedOn": "2026-10-22",
  "title": "Fleetwood Mac’s story comes to Apple TV in The Chain",
  "summary": "Fleetwood Mac’s music has outlasted the arguments, separations, and changing relationships that helped shape it. A new documentary will look at how those connections held together—and how five very different musicians kept finding a shared sound.\n\nFleetwood Mac: The Chain premieres globally on Apple TV on Friday, January 29, 2027. Directed by Frank Marshall, the fully authorized film brings together the voices and perspectives of Mick Fleetwood, John McVie, Christine McVie, Lindsey Buckingham, and Stevie Nicks. Apple says it includes previously unseen footage and exclusive new interviews.\n\nThe title is a fitting choice. “The Chain” is the only song on Rumours credited to all five members, making it a natural thread for a film about their complicated musical bond. The release also arrives as Rumours approaches its fiftieth anniversary.\n\nFor listeners who know the records by heart, the appeal is the opportunity to hear more about the people behind them: what each brought to the music, what pulled them apart, and what kept drawing them together.",
  "photo": {
    "src": "/images/stories/fleetwood-mac-group.webp",
    "width": 696,
    "height": 392,
    "alt": "Fleetwood Mac posing together in a black-and-white band portrait",
    "caption": "Fleetwood Mac. Archive photograph; not a still from the forthcoming documentary."
  },
  "source": {
    "name": "Apple Original Films · Official October 22 announcement",
    "url": "https://www.apple.com/tv-pr/news/2026/10/apple-original-films-unveils-title-and-release-date-for-first-ever-fully-authorized-fleetwood-mac-documentary-fleetwood-mac-the-chain/"
  }
},
{
  "id": "b52s-hollywood-star-2026",
  "artist": "The B-52s",
  "category": "Screen & Stage",
  "announcedOn": "2026-10-21",
  "dateLabel": "Reported",
  "title": "The B-52s to receive Hollywood Walk of Fame star on October 29",
  "summary": "The B-52s will receive a star on the Hollywood Walk of Fame on Thursday, October 29, 2026. The ceremony begins at 11:30 a.m. Pacific / 2:30 p.m. Eastern at 6212 Hollywood Boulevard, outside Amoeba Music.\n\nRichard Blade will host, with Fred Armisen and the Go-Go’s appearing as guest speakers. The band will receive the Walk of Fame’s 2,861st star, in the Recording category. Fans can watch the ceremony live on the official Walk of Fame website.\n\nThe honor recognizes a catalog that includes “Love Shack” and “Roam,” both from 1989’s Cosmic Thing. The Hollywood Chamber of Commerce’s announcement provides the ceremony details and a history of the band.",
  "photo": {
    "src": "/images/news/b52s-athens-2011.jpg",
    "width": 2048,
    "height": 1047,
    "alt": "Concert collage featuring Fred Schneider, Kate Pierson, Cindy Wilson, and Keith Strickland of the B-52s",
    "caption": "The B-52s in Athens, Georgia, February 18, 2011. Clockwise from top left: Fred Schneider, Kate Pierson, Keith Strickland, and Cindy Wilson. Archive concert collage; not the Hollywood ceremony.",
    "credit": "KevinPatrickLaw",
    "url": "https://commons.wikimedia.org/wiki/File:BsLiveCollage.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "source": {
    "name": "Hollywood Chamber of Commerce · Official ceremony announcement",
    "url": "https://walkoffame.com/press_releases/good-stuff-the-b-52s-to-be-honored-by-hollywood-chamber-of-commerce-with-star-on-the-hollywood-walk-of-fame/"
  }
},
{
  "id": "rolling-stones-who-you-callin-crazy",
  "artist": "The Rolling Stones",
  "category": "Releases",
  "announcedOn": "2026-10-20",
  "title": "The Rolling Stones share “Who You Callin’ Crazy” ahead of expanded album",
  "summary": "The Rolling Stones have released “Who You Callin’ Crazy,” a new single featuring saxophonist Courtney Pine. Released on October 20, the track offers a preview of Foreign Tongues, Loose Lips, arriving November 27, 2026.\n\nThe expanded collection brings together five recordings from the creative period surrounding Foreign Tongues. Alongside the new single are “Where There’s A Will,” featuring Steve Winwood on organ, “Human Tide,” “Bad Luck Hideaway,” and “She Still Comes Around.” The release will be available on vinyl, two CDs, and digitally.\n\nWritten by Mick Jagger and Keith Richards and produced by Andrew Watt, the single pairs the band’s guitar lineup with Pine’s saxophone, Steve Jordan on drums, and Matt Clifford on keyboards. The label’s announcement includes a link to hear the track.",
  "photo": {
    "src": "/images/news/stones-band-2018.jpg",
    "width": 5647,
    "height": 3194,
    "alt": "The Rolling Stones taking a bow together after a London concert",
    "caption": "The Rolling Stones in London, May 22, 2018, including Charlie Watts. Archive photo.",
    "credit": "Raph_PH",
    "url": "https://commons.wikimedia.org/wiki/File:Rolling_Stones_bow_post-show,_London,_22_May_2018_(41437870545).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "additionalPhotos": [
    {
      "src": "/images/news/stones-jagger-2018.jpg",
      "width": 5738,
      "height": 3228,
      "alt": "Mick Jagger singing onstage in front of a stadium audience",
      "caption": "Mick Jagger performing in London, May 22, 2018. Archive photo.",
      "credit": "Raph_PH",
      "url": "https://commons.wikimedia.org/wiki/File:Mick_Jagger_onstage_in_London,_22_May_2018_(40532922060).jpg",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
    }
  ],
  "source": {
    "name": "Universal Music Canada · Official October 20 announcement",
    "url": "https://www.universalmusic.ca/2026/10/20/the-rolling-stones-announce-new-single-who-you-callin-crazy-from-forthcoming-deluxe-edition-foreign-tongues-loose-lips/"
  }
},
{
  "id": "u2-thanksgiving-eve-2026",
  "artist": "U2",
  "category": "Screen & Stage",
  "announcedOn": "2026-10-20",
  "title": "U2 to headline Thanksgiving Eve halftime show on Netflix",
  "summary": "U2 will perform at halftime during the Green Bay Packers–Los Angeles Rams game at SoFi Stadium in Inglewood, California, on November 25, 2026. Kickoff is scheduled for 8 p.m. Eastern; the performance will follow during halftime. The appearance comes as the band celebrates 50 years together, bringing their stadium sound to Netflix’s holiday football broadcast.",
  "photo": {
    "src": "/images/news/u2-twickenham-2017.jpg",
    "width": 4899,
    "height": 2763,
    "alt": "U2 performing on a stadium stage surrounded by fans at Twickenham",
    "caption": "U2 at Twickenham Stadium, July 9, 2017. Archive photo.",
    "credit": "Raph_PH",
    "url": "https://commons.wikimedia.org/wiki/File:U2_-_Twickenham_Stadium_-_Sunday_9th_July_2017_U2Twick090717-14_(35946845695).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "source": {
    "name": "U2 · Official October 20 announcement",
    "url": "https://www.u2.com/blogs/news/halftime-headline-for-nfls-thanksgiving-eve-live-on-netflix"
  }
},
{
  "id": "eagles-sphere-january-2027",
  "artist": "Eagles",
  "category": "Tours",
  "announcedOn": "2026-10-20",
  "title": "Eagles add January shows to their Sphere residency",
  "summary": "The Eagles have added January 8 and 9, 2027, to their Sphere residency in Las Vegas. The October 20 announcement brings the residency to 74 shows in total, extending a run that began in September 2024. Fourteen announced performances remain as of October 21, spanning November and December 2026 and January 2027. General ticket sales for the two newly added shows begin October 30 at 10 a.m. Pacific.",
  "tourHeading": "Remaining Sphere residency dates",
  "tourCheckedOn": "October 21, 2026",
  "tourDates": [
    {
      "date": "2026-11-13",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2026-11-14",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2026-11-27",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2026-11-28",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2026-12-04",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2026-12-05",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2026-12-11",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2026-12-12",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2027-01-08",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere · Newly added"
    },
    {
      "date": "2027-01-09",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere · Newly added"
    },
    {
      "date": "2027-01-15",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2027-01-16",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2027-01-22",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    },
    {
      "date": "2027-01-23",
      "city": "Las Vegas, Nevada",
      "venue": "Sphere"
    }
  ],
  "tourUrl": "https://eagles.com/",
  "photo": {
    "src": "/images/news/eagles-2008.jpg",
    "width": 1000,
    "height": 667,
    "alt": "The Eagles performing onstage with guitars during their 2008 tour",
    "caption": "The Eagles on their Long Road Out of Eden tour in 2008, including Glenn Frey. Archive photo; not the current Sphere lineup.",
    "credit": "Steve Alexander",
    "url": "https://commons.wikimedia.org/wiki/File:The_Eagles_in_performance,_2008.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "source": {
    "name": "Eagles · Official October 20 announcement",
    "url": "https://eagles.com/blogs/news/eagles-at-sphere-january-8"
  }
},
  {
    id: "blondie-high-noon-2027",
    artist: "Blondie",
    category: "Releases",
    announcedOn: "2026-10-20",
    dateLabel: "Reported",
    title: "Blondie announce High Noon, with new single “Spectral Eyes”",
    summary: "Blondie’s twelfth studio album, High Noon, is scheduled for February 26, 2027, through BMG. “Spectral Eyes” is available now, and the album features contributions from Johnny Marr, Glen Matlock, and members of Lucius. The band’s official website includes the track listing and links to hear the single.",
    photo: { src: "/images/news/blondie-roundhouse-2017.jpg", width: 4026, height: 2264, alt: "Debbie Harry singing with Blondie against colorful stage lights at the Roundhouse", caption: "Blondie at London’s Roundhouse, May 3, 2017. Archive photo.", credit: "Raph_PH", url: "https://commons.wikimedia.org/wiki/File:Blondie_-_Roundhouse_-_Wednesday_3rd_May_2017_BlondieRoundhouse030517-9_(33633922913).jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
    source: { name: "Blondie · Official album announcement", url: "https://blondie.net/" },
  },
  {
    id: "bon-jovi-forever-tour-2027",
    photo: { src: "/images/news/bon-jovi-live.jpg", width: 1500, height: 2000, alt: "Bon Jovi performing onstage with guitars and drums", caption: "Bon Jovi onstage." },
    artist: "Bon Jovi",
    category: "Tours",
    announcedOn: "2026-10-19",
    title: "Bon Jovi extend the Forever Tour into 2027",
    summary: "Bon Jovi have announced seven stadium and outdoor shows across Australia, the United Kingdom, the United States, and Canada. The 2027 run follows their 2026 return to major stages, including multiple nights at Madison Square Garden and Wembley Stadium. Melbourne opens the itinerary in March, with Toronto closing the announced dates in August.",
    tourDates: [
      { date: "2027-03-04", city: "Melbourne, Australia", venue: "Marvel Stadium" },
      { date: "2027-03-11", city: "Sydney Olympic Park, Australia", venue: "Accor Stadium" },
      { date: "2027-06-24", city: "London, United Kingdom", venue: "BST Hyde Park" },
      { date: "2027-07-15", city: "East Rutherford, New Jersey", venue: "MetLife Stadium" },
      { date: "2027-07-21", city: "Chicago, Illinois", venue: "Soldier Field" },
      { date: "2027-07-28", city: "Foxborough, Massachusetts", venue: "Gillette Stadium" },
      { date: "2027-08-04", city: "Toronto, Canada", venue: "Rogers Stadium" },
    ],
    tourUrl: "https://www.bonjovi.com/live.php",
    source: { name: "Loudwire · October 19, 2026", url: "https://loudwire.com/bon-jovi-2027-tour/" },
  },
  {
    id: "govt-mule-irving-guests-2026",
    artist: "Gov’t Mule",
    category: "Tours",
    announcedOn: "2026-10-19",
    dateLabel: "Reported",
    title: "Gov’t Mule celebrate rock classics with Ziggy Marley and Yola",
    summary: "Gov’t Mule closed their joint tour in Irving, Texas, on October 17 with guest appearances and songs associated with Bob Marley, Led Zeppelin, and the Grateful Dead. Yola joined for “Black Dog,” while Ziggy Marley contributed to “Lively Up Yourself.” Relix’s report recounts the collaborations from the final evening.",
    source: { name: "Relix · Concert report", url: "https://relix.com/news/detail/govt-mule-welcome-ziggy-marley-adam-zimmon-damon-grant-and-yola-in-texas-for-led-zeppelin-grateful-dead-and-bob-marley-covers" },
  },
  {
    id: "bob-dylan-oslo-autumn-2026",
    artist: "Bob Dylan",
    category: "Tours",
    announcedOn: "2026-10-18",
    dateLabel: "Reported",
    title: "Bob Dylan brings surprises to his autumn tour opener",
    summary: "At Oslo Spektrum on October 17, Bob Dylan revisited “Tangled Up in Blue” and performed covers of Randy Newman’s “Louisiana 1927” and Guy Clark’s “Dublin Blues.” The varied set offered a fresh start to his European tour. Relix’s report includes the full setlist from the opening night.",
    source: { name: "Relix · Concert report", url: "https://relix.com/news/detail/bob-dylan-debuts-new-covers-revisits-old-originals-and-welcomes-another-guitarist-in-oslo" },
  },
  {
    id: "iron-maiden-north-america-2027",
    photo: {"src": "/images/news/iron-maiden-2025.jpg", "width": 1920, "height": 1255, "alt": "Blue-lit Iron Maiden stage and audience on the Run For Your Lives tour", "caption": "Iron Maiden at La Défense Arena, July 2025.", "credit": "Chris93", "url": "https://commons.wikimedia.org/wiki/File:Concert_Iron_Maiden_200725_Seventh_Son.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"},
    artist: "Iron Maiden",
    category: "Tours",
    announcedOn: "2026-10-16",
    title: "One more run: Iron Maiden announce North American dates for 2027",
    summary: "Iron Maiden have announced 16 North American shows for the final leg of Run For Your Lives, scheduled for April and May 2027. The itinerary includes Tacoma, Vancouver, Atlanta, and two festival appearances. The band’s announcement includes the full dates and ticket details.",
    source: { name: "Iron Maiden · Official announcement", url: "https://www.ironmaiden.com/rfyl-north-america-2027/" },
  },
  {
    id: "tommy-north-american-theatre-tour",
    photo: {"src": "/images/news/the-who-2020.jpg", "width": 1600, "height": 898, "alt": "Pete Townshend playing an acoustic guitar under blue stage lights", "caption": "Pete Townshend performing in February 2020. Archive photo; not the touring musical cast.", "credit": "Raph_PH", "url": "https://commons.wikimedia.org/wiki/File:WhoPryzm140220_(49647757532).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"},
    artist: "The Who",
    category: "Screen & Stage",
    announcedOn: "2026-10-14",
    title: "Tommy takes the stage on a North American theatre tour",
    summary: "The Who’s Tommy musical is touring North America, with performances scheduled through June 2027. Based on the band’s 1969 concept album, the production brings Pete Townshend’s songs to the stage under director Des McAnuff. This is a theatre production, rather than a concert tour by The Who.",
    source: { name: "The Who · Official announcement", url: "https://www.thewho.com/the-whos-tommy-the-musical-returns-to-u-s-theatres/" },
  },
  {
    id: "motley-crue-take-me-to-the-top",
    photo: {"src": "/images/news/motley-crue-2012.jpg", "width": 1021, "height": 681, "alt": "Mötley Crüe gathered around a piano on a smoky concert stage", "caption": "Mötley Crüe at Sweden Rock, 2012. Archive photo.", "credit": "Bjorn Olsson (Bjornsphoto)", "url": "https://commons.wikimedia.org/wiki/File:M%C3%B6tley_Cr%C3%BCe,_Sweden_Rock_2012.jpg", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"},
    artist: "Mötley Crüe",
    category: "Releases",
    announcedOn: "2026-10-09",
    title: "Mötley Crüe revisit their beginnings with a Leathür-era recording",
    summary: "The band have shared the Leathür Records version of “Take Me To The Top” as part of the Too Fast For Love 45th-anniversary campaign. Their official post links to the lyric video, offering another way into the sound of the band’s debut era.",
    source: { name: "Mötley Crüe · Official announcement", url: "https://www.motley.com/news/2026/10/9/take-me-to-the-top-leathr-records-version-is-out-now" },
  },
];
