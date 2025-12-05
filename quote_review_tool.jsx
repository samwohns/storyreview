import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, ExternalLink, Save, MessageCircle } from 'lucide-react';

const initialSubmissions = [
  {
    id: 1,
    name: "Rebecca Rubinstein",
    displayName: "R.R.",
    chapter: "Durham for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1bxsHg-BSPVlNpEkHHs92F3qtaq8G2M1g",
    quote: `I was facing extreme hopelessness and helplessness about what was going on around me in the news cycle. As a member of our community I was also panicked about how the changes to immigration and our education system would affect me as a student and the people closest to me. Having Tina initially call me and support and encourage me made it much easier for me to take action. I know I'm not alone in this which in turn makes me less afraid of failure. My self interest is grounded in wanting to make my community better for everyone and taking back our power from the wealthiest and most powerful and building up the working and middle class.`,
    analysis: {
      challenge: { score: 3, notes: "Has emotional challenge (hopelessness, panic about immigration/education) but stays abstract - what specifically was she worried about?" },
      choice: { score: 2, notes: "Mentions Tina called her, but doesn't show the choice to organize or any specific action taken" },
      outcome: { score: 1, notes: "Missing - no concrete wins or transformation through collective action" },
      invitation: { score: 2, notes: "Talks about 'not alone' but doesn't directly invite others facing similar challenges" },
      metaNarrative: { score: 3, notes: "Touches on 'taking back power from wealthy/powerful' (democracy by the people) but abstract. Could strengthen solidarity framing." }
    },
    overallAssessment: "NEEDS WORK - Strong emotional stakes but missing concrete organizing story and outcomes. Need to ask: What specific actions has she taken? What has she won or experienced through organizing with others?",
    suggestedRevision: `As a student, I was panicking about how changes to immigration and education policy would affect me and people I love. I felt hopeless until Tina called and invited me to get involved. Since then, I've [SPECIFIC ACTION - canvassed? attended meetings? spoke at board?] alongside neighbors facing the same fears. Together, we're [SPECIFIC OUTCOME or CURRENT CAMPAIGN]. If you're worried about what's happening to our schools and communities, you don't have to face it alone—this is how we build power together.`,
    followUpQuestions: [
      "What specific actions have you taken with Durham for All-Carolina Federation? (canvassing, attending meetings, speaking at hearings?)",
      "What's one thing you've won or experienced through organizing that you couldn't have done alone?",
      "What would you say to another student who's feeling the same panic you felt?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 2,
    name: "Ian",
    displayName: "Ian",
    chapter: "Durham for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1K7bRZ5c0MP2NPOaETG0Scj3YRMk93ikP",
    quote: `Activism has been a fundamental part of my identity for my whole life. Through the 90's, I took part in demonstrations in opposition to globalization... After some personal losses and setbacks, I became burnt out and I self isolated... This was until I saw a flyer for a Durham For All meeting and felt compelled to attend. At the meeting D4A was debriefing on the results of the 2023 campaign. I was impressed by the results they had won... In 2024, I was part of our efforts for the elections. As part of the Activation Team, I participated in phone banking... In 2025, we voted to set our focus on Durham Public Schools... I love my state and my city and believe in North Carolina's potential to be a model of progressive government.`,
    analysis: {
      challenge: { score: 4, notes: "Good - burnout, isolation, disengagement from community after losses" },
      choice: { score: 4, notes: "Clear moment - saw flyer, attended meeting, had 1:1 with Cedric, became member" },
      outcome: { score: 3, notes: "Found 'activist home and community' but could be more specific about wins or transformation" },
      invitation: { score: 2, notes: "Ends with his love for NC, not an invitation to others" },
      metaNarrative: { score: 3, notes: "Mentions 'government just and accountable to the people' but abstract. Story shows solidarity (finding community) but doesn't name it." }
    },
    overallAssessment: "CLOSE - Great isolation→solidarity arc but too long and ends focused on him/CF rather than inviting others. Need to tighten and add direct invitation.",
    suggestedRevision: `After years of activism, personal losses left me burnt out and isolated. I was still angry about injustice but disconnected from community. When I saw a flyer for Durham for All-Carolina Federation and walked into that meeting, everything changed. I found people who weren't just protesting—they were winning and building real power together. Now I'm canvassing with neighbors to organize DPS families, and I've found both purpose and belonging. If you're tired of fighting alone, come find your people.`,
    followUpQuestions: [
      "What's one specific win or moment that showed you this was different from past activism?",
      "What would you say to someone who's burnt out on politics but still cares?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 3,
    name: "Natalia Artigas",
    displayName: "Natalia Artigas",
    chapter: "Durham for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1vrMBBlCUURqsGb2ZE5UQH7zr78g4x5JC",
    quote: `I feel frustration and disappointing knowing that the money and resources are there to help our community... I have in my adult life felt a financial scarcity fear and anxiety due to having work multiple jobs that all don't pay enough... We've been made to be isolated for a time now, and knew If I wanted change, I had to make the active choice to join my community. Organizing has shown me it's possible to create change through building relationships outside of the institutions that separate us.`,
    analysis: {
      challenge: { score: 4, notes: "Strong - working multiple jobs, financial scarcity, isolation. Very relatable." },
      choice: { score: 3, notes: "Good philosophical point about 'active choice to join community' but missing the specific moment/action" },
      outcome: { score: 2, notes: "Talks about 'building relationships' and 'being cared for' but no concrete wins" },
      invitation: { score: 2, notes: "Doesn't directly invite others facing similar financial struggles" },
      metaNarrative: { score: 4, notes: "Strong on solidarity ('isolation is intentional,' 'relationships outside institutions that separate us') and shared thriving ('cared for in ways society doesn't value'). Good!" }
    },
    overallAssessment: "GOOD START - Strong challenge and good meta-narrative framing, but needs a specific organizing story and direct invitation to others working multiple jobs.",
    suggestedRevision: `Working multiple jobs that don't pay enough left me exhausted and isolated. I thought that's just how it had to be—until I realized the isolation we feel is intentional. When I joined Durham for All-Carolina Federation, I found neighbors facing the same struggles, and together we're building relationships outside the institutions that keep us apart. [SPECIFIC ACTION/WIN]. If you're tired of working yourself to the bone and still falling behind, come organize with us—this is how we fight for shared thriving.`,
    followUpQuestions: [
      "What specific organizing actions have you taken with Durham for All-Carolina Federation?",
      "What's one thing you've experienced through organizing that you couldn't have done alone?",
      "What would you say to someone else working multiple jobs who feels like nothing will change?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 4,
    name: "Stephena Digsby",
    displayName: "Anonymous (Durham)",
    chapter: "Durham for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1LNZAFRpcebMlaV-KBJA-FOsjSj2oCLsY",
    quote: `I organize with Carolina Federation because I believe i. Who they are and what they teach. I also organized because I believe that demanding change doesn't stop after you've won your governor seat, mayor seat or etc.. I remember when I first joined Durham For All I was door knocking for our mayor is my first time and I had no idea what to do what to think but I'm at so many people from different backgrounds and got to have very eye-opening conversations and later on we did a March to go vote in a lot of those people that I had talked to and organized to come out and vote we're out there with their families...`,
    analysis: {
      challenge: { score: 2, notes: "Implied but not stated - what was driving her to knock doors? What problem was she facing?" },
      choice: { score: 3, notes: "Good moment - 'had no idea what to do' but went door knocking anyway" },
      outcome: { score: 4, notes: "Great! People she talked to showed up at the march with their families. That's organizing!" },
      invitation: { score: 2, notes: "Ends with reflection on organizing working, but no direct invitation" },
      metaNarrative: { score: 3, notes: "Shows democracy by the people (door knocking, march to vote) but could be more explicit. 'Power of the people is extraordinary' is good." }
    },
    overallAssessment: "HAS POTENTIAL - Great story buried in here about door knocking → march turnout. Need to surface the challenge and add invitation.",
    suggestedRevision: `The first time I knocked on a door for Durham for All-Carolina Federation, I had no idea what I was doing. But I kept showing up, having real conversations with neighbors about what we needed to change. When we organized a march to the polls, the people I'd talked to came out—with their families. That's democracy by the people. If you want to see your community show up and build real power together, come knock doors with us.`,
    followUpQuestions: [
      "What made you decide to try door knocking even though you didn't know what you were doing?",
      "What was it like seeing those families at the march?",
      "What would you tell someone who's nervous about knocking their first door?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 5,
    name: "Ahmayah Smith",
    displayName: "A.S.",
    chapter: "Durham for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=14yGwL9IDqYic8kyQdi4nssD8RJpj-1w-",
    quote: `When my grandfather struggled to get the healthcare he needed, I realized so many families around me were dealing with the same thing. Trying to access care, childcare, and basic resources that should be guaranteed. That's why I chose to organize and canvass with Carolina Federation, knocking doors and talking with neighbors to help secure Alison Riggs' seat so we could protect the things our communities depend on. Through that work, I've watched people my age get connected to resources, felt myself grow into someone others can turn to, and experienced what it's like to win when we stand together. If you're tired of feeling like you have to face these challenges alone, come organize with us. Our power is real when we build it side by side.`,
    analysis: {
      challenge: { score: 5, notes: "Excellent - grandfather's healthcare struggle, connected to broader family challenges" },
      choice: { score: 5, notes: "Clear choice - organized and canvassed, knocked doors, specific campaign (Alison Riggs)" },
      outcome: { score: 5, notes: "Multiple outcomes - people connected to resources, personal growth, 'experienced what it's like to win'" },
      invitation: { score: 5, notes: "Perfect ending - direct invitation to others facing similar challenges" },
      metaNarrative: { score: 5, notes: "Hits all three: solidarity ('stand together,' 'side by side'), shared thriving ('resources that should be guaranteed'), democracy by the people ('our power is real when we build it')" }
    },
    overallAssessment: "READY TO USE ✓ - This is exactly what we're looking for. Challenge-Choice-Outcome-Invitation all present, strong meta-narrative.",
    suggestedRevision: null,
    followUpQuestions: [],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 6,
    name: "Karrie Parrish",
    displayName: "K.P. / Karrie",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1RNzhj3TkSqcn_W3SWFQQItxEPM8CXkWY",
    quote: `I love being a member of Guilford For All because, with them, I am able to use my voice to affect actual change in my own community. With the support of my comrades, I wrote a letter to my county commissioner representative, I spoke at the budget hearing, and I participated in a peaceful march to demand more funding for public schools. Together, we won $12.4 million in funding for local schools!! Together we are strong!!`,
    analysis: {
      challenge: { score: 2, notes: "Missing - what problem was she facing? Why did school funding matter to her personally?" },
      choice: { score: 4, notes: "Good actions listed - letter, spoke at hearing, marched" },
      outcome: { score: 5, notes: "Excellent - $12.4 million won! Concrete and powerful." },
      invitation: { score: 3, notes: "'Together we are strong' is close but could be more direct invitation" },
      metaNarrative: { score: 4, notes: "Strong on solidarity ('with support of my comrades,' 'together we are strong') and democracy ('use my voice,' spoke at hearing). Could add shared thriving angle." }
    },
    overallAssessment: "ALMOST THERE - Great actions and amazing win, but needs her personal stakes upfront. Why did she care about school funding?",
    suggestedRevision: `[PERSONAL STAKE - why did school funding matter to Karrie? Kids in the schools? Grandkids? Neighbor's kids?] When I heard Guilford County was shortchanging our schools, I couldn't just sit by. With the support of my comrades at Guilford for All-Carolina Federation, I wrote my county commissioner, spoke at the budget hearing, and marched alongside my neighbors. Together, we won $12.4 million in new funding for local schools. That's what democracy by the people looks like. If you care about our kids and our community, join us—together we are strong.`,
    followUpQuestions: [
      "What made you personally care about school funding? Do you have kids or grandkids in the schools?",
      "What was it like speaking at your first budget hearing?",
      "What would you tell someone who thinks their voice doesn't matter?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 7,
    name: "Makeba Casey",
    displayName: "Makeba Casey",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1-koXTklEb2njGIJIGntMaPl5bQcEGoZX",
    quote: `Right now, people are struggling to get access to housing, healthcare and decent wages. As a person with chronic illness, I need healthcare to function and live a decent life. I am committed to organizing with others because I believe that none of us are free until we are all free. The changes I've seen include winning almost $2 million dollars from the City of Greensboro to make sure that folks going through eviction court have access to legal representation... I have also been personally transformed through organizing work. I have developed confidence, assertiveness, found my voice and issues I care deeply about.`,
    analysis: {
      challenge: { score: 5, notes: "Excellent - chronic illness, needs healthcare to function. Very concrete personal stake." },
      choice: { score: 3, notes: "Commitment is there but the specific choice/moment to organize is fuzzy" },
      outcome: { score: 5, notes: "Great wins - $2M for eviction defense, personal transformation" },
      invitation: { score: 3, notes: "'None of us are free until all are free' is good framing but needs more direct invitation" },
      metaNarrative: { score: 5, notes: "Excellent - 'none of us are free until we are all free' is perfect solidarity framing. Shared thriving (healthcare, housing, wages). Strong." }
    },
    overallAssessment: "STRONG - Great personal stakes, concrete wins, excellent meta-narrative. Need to sharpen the choice moment and add direct invitation.",
    suggestedRevision: `As someone with chronic illness, I need healthcare to function and live with dignity. But I knew I couldn't win that fight alone. When I joined Guilford for All-Carolina Federation, I found neighbors facing their own struggles—housing, wages, healthcare. Together, we won $2 million from the city to provide lawyers for families facing eviction. That's what solidarity looks like: none of us are free until all of us are free. If you're fighting to survive in a system that doesn't care, join us.`,
    followUpQuestions: [
      "What made you decide to join Guilford for All-Carolina Federation specifically?",
      "What was your role in winning the eviction defense funding?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 8,
    name: "LaToya Winslow",
    displayName: "LaToya W.",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=17eh2udHMnjn5xNvYum1v-zhE6sl8_aue",
    quote: `Underpinning my self-interest is being a Black Woman in America. During 2020, COVID-19 was newly rampant, and it was a summer of immense political change and protest. Things felt out of control... I needed something to help me take back my sense of control. The challenge of seeing where the undesirable place the country as a whole was heading at the national level felt like I didn't have the power to make any real change, but at the local level, that felt attainable. And as a group, we have had so many wins and made real change for our neighbors... The reality is, no one is coming to save us; we have to be the ones to save ourselves, and we save ourselves through acts of caring. When we rally for our community, knock doors in our neighborhoods, and hold elected officials accountable, those are acts of caring.`,
    analysis: {
      challenge: { score: 5, notes: "Powerful - Black woman in America, 2020 chaos, feeling out of control" },
      choice: { score: 4, notes: "Good - realized local level was attainable, chose to focus power there" },
      outcome: { score: 4, notes: "'So many wins' mentioned + reframing of American dream, but could name specific wins" },
      invitation: { score: 5, notes: "Excellent - 'No one is coming to save us; we have to save ourselves through acts of caring'" },
      metaNarrative: { score: 5, notes: "Outstanding - 'we save ourselves through acts of caring' reframes solidarity beautifully. 'Hold elected officials accountable' = democracy by the people. This is the meta-narrative gold standard." }
    },
    overallAssessment: "STRONG - Powerful framing and excellent meta-narrative language. Would be even stronger with 1-2 specific wins named.",
    suggestedRevision: `In 2020, as a Black woman watching COVID and the protests unfold, everything felt out of control. I needed to put my anxiety somewhere—and I realized that while I couldn't change what was happening nationally, I could build real power locally. That's when I joined Guilford for All-Carolina Federation. We've knocked doors, rallied at county meetings, and won [SPECIFIC WIN - the $2M eviction defense? School funding?]. The reality is, no one is coming to save us—we have to save ourselves through acts of caring. When we show up for our neighbors and hold elected officials accountable, that's democracy by and for the people. If you're ready to stop waiting and start building, join us.`,
    followUpQuestions: [
      "What's one specific win you're most proud of being part of?",
      "What was the moment you realized local organizing could actually work?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 9,
    name: "Kyah Creekmore (duplicate entry)",
    displayName: "Kyah Creekmore",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1SMLpWxgJKy6MTi6Cth-1eryq_R0mDRSS",
    quote: `DUPLICATE`,
    analysis: {
      challenge: { score: 0, notes: "DUPLICATE" },
      choice: { score: 0, notes: "DUPLICATE" },
      outcome: { score: 0, notes: "DUPLICATE" },
      invitation: { score: 0, notes: "DUPLICATE" },
      metaNarrative: { score: 0, notes: "DUPLICATE" }
    },
    overallAssessment: "DUPLICATE - See submission #12 for better version with specific $12M win. Use #12 instead.",
    suggestedRevision: "See submission #12",
    followUpQuestions: [],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 10,
    name: "LaToya Winslow (duplicate)",
    displayName: "LaToya W.",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1FWrAugOhMuGEqljwK2W9yARxjp8a1ux6",
    quote: `DUPLICATE`,
    analysis: {
      challenge: { score: 0, notes: "DUPLICATE" },
      choice: { score: 0, notes: "DUPLICATE" },
      outcome: { score: 0, notes: "DUPLICATE" },
      invitation: { score: 0, notes: "DUPLICATE" },
      metaNarrative: { score: 0, notes: "DUPLICATE" }
    },
    overallAssessment: "DUPLICATE - Same as submission #8. Use #8.",
    suggestedRevision: "See submission #8",
    followUpQuestions: [],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 11,
    name: "Claudette McClinton",
    displayName: "C.M.",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1LEHhm7nEJZuxhZm1nOreAzcsX-bPFkz4",
    quote: `A few years ago, my neighbor Tamara reached out to me to and shared news that Guilford for All was running a campaign to hold the city accountable for the waste management and pollution problems in our neighborhood. I lived in this neighborhood for 35 years and to me, the problem felt like it's was just the way things would be. Tamara invited me to a G4A meeting for the "Safe Street Campaign" where members and the community gathered to get informed, talk about solutions and discuss our plan. After attending a few meetings, I decided that just talking and complaining about the trash wasn't going to solve the problem; I stepped out of my comfort zone and joined my neighbors walking throughout with bags and litter pickers. Together we beautified our community. As a result of the campaign, we got the city to agree to scheduled pickups of the different types of waste. They also started the "Guilford County Tool Box Truck" a resource that allows community members to borrow lawn care tools to used free of charge.`,
    analysis: {
      challenge: { score: 5, notes: "Excellent - 35 years of trash problems, thought it was 'just the way things would be'" },
      choice: { score: 5, notes: "Perfect - neighbor invited her, attended meetings, stepped out of comfort zone to join cleanup" },
      outcome: { score: 5, notes: "Concrete wins - scheduled pickups, Tool Box Truck program created" },
      invitation: { score: 3, notes: "Ends with personal reflection but could add direct invitation" },
      metaNarrative: { score: 4, notes: "Shows solidarity (neighbor reached out, worked together) and shared thriving (community resources). Could name 'holding city accountable' as democracy." }
    },
    overallAssessment: "EXCELLENT - Nearly perfect. Just needs a direct invitation at the end.",
    suggestedRevision: `For 35 years, I watched trash pile up in my neighborhood—bulk waste, furniture, debris sitting on curbs for weeks. I thought that's just the way things would be. Then my neighbor Tamara invited me to a Guilford for All-Carolina Federation meeting about the "Safe Street Campaign." I stepped out of my comfort zone and joined my neighbors to clean up our streets and hold the city accountable. We won: the city agreed to scheduled pickups and created the Tool Box Truck so families can borrow lawn equipment for free. That's what it looks like when neighbors organize together for shared thriving. If your neighborhood has been neglected, don't accept it—join us and fight for what you deserve.`,
    followUpQuestions: [
      "Would you be comfortable adding an invitation at the end for others whose neighborhoods have been neglected?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 12,
    name: "Kyah Creekmore",
    displayName: "Kyah Creekmore",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1hIfgiwYcXrM-RdmsdJGwV2qG_DFZn3vY",
    quote: `I stepped into organizing because I was kicked out of my housing and a neighbor invited me to a meeting where I felt immediately welcomed! Realized that I must be the change I wanted to see and that there's many others inhibiting the same feelings. Found community and raised my voice to turn hardship and isolation into power and solidarity with other like-minded people fighting back! One of those times we stacked county commissioner meeting to turn $0 into $12 million extra dollars for our school teachers & bus drivers! If you need a way to make change in your community then join us!`,
    analysis: {
      challenge: { score: 5, notes: "Powerful - kicked out of housing. Immediate, concrete, personal" },
      choice: { score: 5, notes: "Neighbor invited her to meeting, felt welcomed, chose to raise her voice" },
      outcome: { score: 5, notes: "Amazing - $0 → $12 million for schools! Concrete, collective win" },
      invitation: { score: 5, notes: "Direct: 'If you need a way to make change in your community then join us!'" },
      metaNarrative: { score: 5, notes: "Excellent - 'hardship and isolation into power and solidarity' is the exact frame. 'Stacked county commissioner meeting' = democracy by the people." }
    },
    overallAssessment: "READY TO USE ✓ - This is excellent. Has everything: housing crisis, neighbor invitation, specific win ($12M), direct invitation, strong meta-narrative.",
    suggestedRevision: `I got kicked out of my housing and didn't know what to do. Then a neighbor invited me to a Guilford for All-Carolina Federation meeting, and I felt immediately welcomed. I found others facing the same struggles and realized we could turn our hardship and isolation into power and solidarity. Together, we packed the county commissioner meeting and turned $0 into $12 million in new funding for school teachers and bus drivers. That's democracy by the people. If you need a way to make change in your community, join us!`,
    followUpQuestions: [],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 13,
    name: "Nigel Bristow",
    displayName: "Nigel Bristow",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1g9L0yZksAtEIM3yN_Oh1s75X2FpPbW0j",
    quote: `I organize with Carolina Federation because I think it's crucial to engage voters and learn what their significant issues and concerns are. We then can organize those voters to push and support those candidates that will work to address those issues and make their lives better.`,
    analysis: {
      challenge: { score: 1, notes: "Missing - no personal stake or challenge mentioned" },
      choice: { score: 2, notes: "Says 'I organize' but no story of how/why he started" },
      outcome: { score: 1, notes: "Missing - no wins or transformations mentioned" },
      invitation: { score: 1, notes: "Missing - describes organizing abstractly but doesn't invite others" },
      metaNarrative: { score: 2, notes: "Touches on democracy (engaging voters, supporting candidates) but too abstract. Missing solidarity and shared thriving entirely." }
    },
    overallAssessment: "NEEDS SIGNIFICANT WORK - This reads like a description of organizing, not a personal story. Need to draw out: What brought Nigel to organizing? What's he experienced? What has he won?",
    suggestedRevision: "Cannot draft revision without more information. Need follow-up conversation.",
    followUpQuestions: [
      "What problem or experience brought you to organizing in the first place?",
      "What's one specific moment that showed you organizing works?",
      "What have you seen change in your community through this work?",
      "What would you tell a neighbor who feels like voting doesn't matter?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 14,
    name: "Lisa Espy",
    displayName: "Lisa Espy",
    chapter: "New Hanover for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1BIbEpTVlpJrBKH42H7UigNNojoIiyHBT",
    quote: `Challenge: Classified workers in the NC public school system do you receive the pay or respect they deserve. Choice: Stop sitting by complacently and be apart of a solution to bring awareness of the problem. I became an active member of NCAE and joined New Hanover for All. Outcome: received training, learned helpful information, established coalitions with like-minded groups, and took part in a campaign. Sadly became more of a mobilizer aa opposed to an organizer. This must change. I need help becoming an organizer.`,
    analysis: {
      challenge: { score: 3, notes: "Good issue (classified worker pay) but is this her personal experience? Is she a classified worker?" },
      choice: { score: 3, notes: "Joined NCAE and NHFA, but missing the personal moment" },
      outcome: { score: 2, notes: "Training and coalitions are process, not wins. Honest reflection about mobilizing vs organizing." },
      invitation: { score: 1, notes: "Missing - ends with her own development needs, not invitation to others" },
      metaNarrative: { score: 2, notes: "Shared thriving implied (workers deserve pay/respect) but not developed. Missing solidarity and democracy framing." }
    },
    overallAssessment: "NEEDS WORK - Lisa is being very honest about her journey, but this reads more like self-reflection than a recruiting story. Need to find her personal stake and any wins.",
    suggestedRevision: "Cannot draft strong revision without understanding Lisa's personal connection to the classified worker issue. Need follow-up.",
    followUpQuestions: [
      "Are you a classified worker? Or what's your personal connection to this issue?",
      "What's one thing you've seen change because of the organizing you've been part of?",
      "What would you tell another school worker who's frustrated but not sure what to do?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 15,
    name: "LaTasha Murray",
    displayName: "LaTasha Murray",
    chapter: "New Hanover for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1AZooKrSv0QJKdlrnyf-mRzXrO5HNMjLh",
    quote: `My husband and I made a clear decision on moving to Wilmington. We had heard the rumors about it being a racist city... I have dealt with racism with both of my children in New Hanover County. I have sent emails, requested parent teacher meetings, spoken with the Superintendent, County Commissioners, Mayor, had help from the NAACP and showed up to the Board of Education meeting... The outcome, each hurdle that we faced showed our children there is a way to fight. You don't have get violent, curse people out and step outside of character. Use your voice and pen... Our daughter use the tools while she was in Nursing school and it worked. She has been a RN in Greenville, NC for three years... Our son, received a scholarship and is an Officer in the Marines.`,
    analysis: {
      challenge: { score: 5, notes: "Powerful - racism against her children in NC schools. Deeply personal." },
      choice: { score: 4, notes: "Good - took action through multiple channels (emails, meetings, NAACP, board meetings)" },
      outcome: { score: 4, notes: "Beautiful - children learned to fight, daughter became RN, son became Marine officer" },
      invitation: { score: 3, notes: "'Use your voice and pen' is good advice but could be more direct invitation to NHFA" },
      metaNarrative: { score: 3, notes: "Shows democracy by the people (speaking at meetings, holding officials accountable) but could strengthen solidarity framing." }
    },
    overallAssessment: "STRONG STORY - Powerful family narrative about fighting racism in schools. Could be tightened and connected more directly to NHFA/collective organizing.",
    suggestedRevision: `When we moved to Wilmington, we'd heard the rumors about racism. Then my children experienced it firsthand in New Hanover County schools. I wasn't going to let it stand. I sent emails, met with teachers and the superintendent, spoke at the Board of Education, and connected with the NAACP and New Hanover for All-Carolina Federation. I learned that when you fight alongside others, you're stronger. We showed our kids you don't have to accept injustice—you use your voice and your pen. Today my daughter is an RN and my son is a Marine officer, and they both know how to stand up for themselves and their community. If your family is facing injustice in our schools, don't fight alone—join us.`,
    followUpQuestions: [
      "What role has New Hanover for All-Carolina Federation specifically played in your organizing?",
      "Would you be comfortable with the suggested revision that connects your story to inviting others to join?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 16,
    name: "Robert Bellamy",
    displayName: "Robert Bellamy",
    chapter: "New Hanover for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1bgA8YozEnCjKZjWuzCteQJPqeKMuqtMK",
    quote: `I organize with the Carolina Federation, and I was inspired to join through engaging conversations, shared ideas, and finding camaraderie within a progressive community of movers and shakers (members). I would tell people about my own personal experiences getting involved and how NHFA is working toward reshaping the city for all of us... When I first moved to this city, I did not feel attached. I did not know what was happening around me. Since learning about the issues, I have used my voice to make a difference and have become family with organizations that care about human rights. I now feel a sense of belonging.`,
    analysis: {
      challenge: { score: 3, notes: "Good start - felt unattached, didn't know what was happening when he moved to the city" },
      choice: { score: 3, notes: "Joined through conversations and camaraderie, but missing the specific moment" },
      outcome: { score: 3, notes: "'Sense of belonging' is good but what concrete change has he seen or helped create?" },
      invitation: { score: 2, notes: "'Speak Ya Peace NC' is his sign-off but not a direct invitation" },
      metaNarrative: { score: 3, notes: "'Reshaping the city for all of us' touches shared thriving. 'Become family' shows solidarity. But abstract—needs concrete examples." }
    },
    overallAssessment: "NEEDS WORK - Robert has a good isolation→belonging arc but it's too focused on the organization and abstract concepts. Need specific stakes and wins.",
    suggestedRevision: "Cannot draft strong revision without understanding Robert's specific stakes. Need follow-up conversation.",
    followUpQuestions: [
      "What specific issue or problem made you want to get involved?",
      "What's one thing you've seen change in Wilmington because of organizing?",
      "What would you tell someone who just moved here and feels disconnected like you did?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 17,
    name: "Lily Nicole Nichelle",
    displayName: "Lily Nicole Nichelle",
    chapter: "New Hanover for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1_e9RwXfuqMh0o5VPCTKLT-0mIY2nKjHD",
    quote: `I joined Carolina Federation for organizing because I have been doing work with them in the community previously... From the hurricane in Florence clean up in 2018 on the north side where we were walking red wagons around directly checking on our neighbors and pulling people out of their houses, giving them food and water and just toys for the children; to becoming activated in the George Floyd protest in 2020 where I helped become the face of awareness of our issues, highlighting the structural violence and the systemic discrepancies... My existence is about restoring the power to the people, helping them find their voice, and fighting for a better future. Carolina Federation is morally aligned with my existence & I see real change, I see a real strategic plan, and I see real hope for a stronger powerful future.`,
    analysis: {
      challenge: { score: 3, notes: "Implied challenges (Hurricane Florence, George Floyd) but what's her personal stake?" },
      choice: { score: 4, notes: "Good actions - hurricane relief with red wagons, GF protests, NCAE organizing" },
      outcome: { score: 3, notes: "'Real change' and 'hope' mentioned but no specific wins" },
      invitation: { score: 2, notes: "Ends focused on CF alignment with her values, not inviting others" },
      metaNarrative: { score: 4, notes: "'Restoring power to the people' is great democracy framing. Red wagon story shows solidarity in action." }
    },
    overallAssessment: "HAS GREAT MATERIAL - Amazing story about Hurricane Florence relief (red wagons!) but buried. Need to pull that forward and add specific outcome + invitation.",
    suggestedRevision: `After Hurricane Florence, I walked through the north side of Wilmington with a red wagon, checking on neighbors, pulling people out of flooded homes, bringing food and water and toys for kids. That's when I learned what solidarity looks like—we show up for each other. Since then, I've organized with NCAE and New Hanover for All-Carolina Federation because restoring power to the people is what I'm here for. [SPECIFIC WIN if available]. If you want to be part of building a future where we take care of each other, join us.`,
    followUpQuestions: [
      "What's one specific win or change you've seen through your organizing work?",
      "What would you tell someone who wants to help their community but doesn't know where to start?"
    ],
    updatedVersion: "",
    notes: ""
  },
  {
    id: 18,
    name: "Makeba Casey (duplicate)",
    displayName: "M.C.",
    chapter: "Guilford for All-Carolina Federation",
    photo: "https://drive.google.com/open?id=1M4YO-hDXQoz1ouSAP2w1be1cftU8yVyv",
    quote: `Quote already submitted`,
    analysis: {
      challenge: { score: 0, notes: "DUPLICATE" },
      choice: { score: 0, notes: "DUPLICATE" },
      outcome: { score: 0, notes: "DUPLICATE" },
      invitation: { score: 0, notes: "DUPLICATE" },
      metaNarrative: { score: 0, notes: "DUPLICATE" }
    },
    overallAssessment: "DUPLICATE - See submission #7",
    suggestedRevision: "Duplicate - see #7",
    followUpQuestions: [],
    updatedVersion: "",
    notes: ""
  }
];

function QuoteReviewTool() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [copiedMessage, setCopiedMessage] = useState('');
  
  const current = submissions[currentIndex];
  const totalScore = current.analysis.challenge.score + current.analysis.choice.score + 
                     current.analysis.outcome.score + current.analysis.invitation.score + 
                     current.analysis.metaNarrative.score;
  
  const getStatusColor = (score) => {
    if (score >= 22) return 'bg-green-100 border-green-500 text-green-800';
    if (score >= 15) return 'bg-yellow-100 border-yellow-500 text-yellow-800';
    return 'bg-red-100 border-red-500 text-red-800';
  };
  
  const getStatusLabel = (score) => {
    if (score >= 22) return '✓ Ready to Use';
    if (score >= 15) return '◐ Almost There';
    return '✗ Needs Work';
  };
  
  const getScoreColor = (score) => {
    if (score >= 4) return 'text-green-600';
    if (score >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const generateConversationScript = () => {
    const firstName = current.name.split(' ')[0].split('-')[0].split('/')[0].trim();
    
    if (current.followUpQuestions.length === 0) {
      return `CONVERSATION WITH ${firstName.toUpperCase()}

[Opening]
"Hey ${firstName}, I wanted to connect about the story you submitted for our brochure. Your story is powerful—it's exactly the kind of thing that helps people see themselves in our work and feel like they can be part of building power too."

[Share the vision]
"We're putting together materials that show what's possible when people organize together. Going public with your story is real leadership—it's going to help bring more people into this fight."

[Confirm details]
"I want to make sure we have everything right. Here's how we're thinking about featuring your quote: [READ THE QUOTE BACK]

Does that capture what you want to say? Anything you'd change?"

[Close]
"I'll send you a final version before anything goes to print. Nothing gets used without your sign-off."`;
    }
    
    return `CONVERSATION WITH ${firstName.toUpperCase()}

[Opening]
"Hey ${firstName}, I wanted to connect about the story you submitted for our brochure. There's some powerful stuff in here—[MENTION SPECIFIC STRONG ELEMENT FROM THEIR QUOTE]. This is the kind of story that helps people see themselves in our work."

[Share the suggested revision]
"I took a first pass at tightening it up. Here's what I drafted—tell me what you think:

${current.suggestedRevision || '[Use original quote if no revision]'}

What do you think? Does that capture what you want to say?"

[Ask follow-up questions to strengthen]
"I also wanted to ask you a few things that could make this even stronger:"

${current.followUpQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n\n')}

[Listen and take notes]
[Write down their answers - these will help you revise the quote]

[Close]
"This is great. I'll put together an updated version based on what you shared and send it to you for approval. Nothing gets used without your sign-off."`;
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedMessage(label);
    setTimeout(() => setCopiedMessage(''), 2000);
  };

  const updateField = (field, value) => {
    const updated = [...submissions];
    updated[currentIndex] = { ...updated[currentIndex], [field]: value };
    setSubmissions(updated);
  };

  const goNext = () => {
    let next = currentIndex + 1;
    while (next < submissions.length && submissions[next].overallAssessment.includes('DUPLICATE')) {
      next++;
    }
    if (next < submissions.length) setCurrentIndex(next);
  };

  const goPrev = () => {
    let prev = currentIndex - 1;
    while (prev >= 0 && submissions[prev].overallAssessment.includes('DUPLICATE')) {
      prev--;
    }
    if (prev >= 0) setCurrentIndex(prev);
  };

  const isDuplicate = current.overallAssessment.includes('DUPLICATE');

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header with training context */}
        <div className="bg-blue-900 text-white rounded-lg shadow-sm p-4 mb-4">
          <h1 className="text-xl font-bold">Quote Review Tool</h1>
          <p className="text-blue-200 text-sm mt-1">Member Photo & Quote Collection Project</p>
          <div className="mt-3 p-3 bg-blue-800 rounded text-sm">
            <p className="font-medium">📋 FOR ORGANIZER TRAINING</p>
            <p className="text-blue-200 mt-1">The ratings and analysis below are to help YOU understand what makes a strong quote. <strong>Do not share scores with members.</strong> Use this to prepare for your conversation, then use the script to talk with them about strengthening their story.</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">
              Submission {currentIndex + 1} of {submissions.length}
            </span>
            <div className="flex gap-2">
              <button 
                onClick={goPrev}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
              >
                ← Previous
              </button>
              <button 
                onClick={goNext}
                disabled={currentIndex === submissions.length - 1}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {isDuplicate ? (
          <div className="bg-gray-200 rounded-lg p-8 text-center">
            <p className="text-gray-600 font-medium">This is a duplicate entry.</p>
            <p className="text-gray-500 mt-2">{current.overallAssessment}</p>
            <button onClick={goNext} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">
              Skip to Next →
            </button>
          </div>
        ) : (
          <>
            {/* Member Info Card */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-semibold">{current.name}</h2>
                  <p className="text-sm text-gray-500">Display as: {current.displayName}</p>
                  <p className="text-sm text-blue-600">{current.chapter}</p>
                </div>
                <div className={`px-3 py-1 rounded-full border-2 text-sm font-medium ${getStatusColor(totalScore)}`}>
                  {getStatusLabel(totalScore)} ({totalScore}/25)
                </div>
              </div>
              <a 
                href={current.photo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-sm text-blue-600 hover:underline"
              >
                <ExternalLink size={14} /> View Photo
              </a>
            </div>

            {/* Original Quote */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <h3 className="font-semibold text-gray-700 mb-2">Original Quote</h3>
              <div className="bg-gray-50 rounded-lg p-4 text-gray-700 text-sm leading-relaxed max-h-48 overflow-y-auto">
                {current.quote}
              </div>
            </div>

            {/* Analysis - FOR ORGANIZER TRAINING */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4 border-l-4 border-amber-400">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-semibold text-gray-700">Analysis</h3>
                <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">FOR YOUR AWARENESS - DON'T SHARE WITH MEMBER</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {['challenge', 'choice', 'outcome', 'invitation', 'metaNarrative'].map((key) => (
                  <div key={key} className={`bg-gray-50 rounded-lg p-3 ${key === 'metaNarrative' ? 'col-span-2' : ''}`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium capitalize">
                        {key === 'metaNarrative' ? 'Meta-Narrative (democracy / solidarity / shared thriving)' : key}
                      </span>
                      <span className={`font-bold ${getScoreColor(current.analysis[key].score)}`}>
                        {current.analysis[key].score}/5
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">{current.analysis[key].notes}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm font-medium text-blue-900">{current.overallAssessment}</p>
              </div>
            </div>

            {/* Conversation Script */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4 border-l-4 border-green-500">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <MessageCircle size={18} className="text-green-600" />
                  <h3 className="font-semibold text-gray-700">Conversation Script</h3>
                </div>
                <button 
                  onClick={() => copyToClipboard(generateConversationScript(), 'script')}
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  <Copy size={14} /> Copy Script
                </button>
              </div>
              <p className="text-xs text-gray-500 mb-3">Use this to guide your conversation with the member. Share the suggested revision and ask questions to strengthen their story.</p>
              <div className="bg-green-50 rounded-lg p-4 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap max-h-80 overflow-y-auto border border-green-200">
                {generateConversationScript()}
              </div>
              {copiedMessage === 'script' && (
                <p className="text-xs text-green-600 mt-1">Copied to clipboard!</p>
              )}
            </div>

            {/* Suggested Revision (if exists) */}
            {current.suggestedRevision && !current.suggestedRevision.includes('Cannot draft') && !current.suggestedRevision.includes('Duplicate') && !current.suggestedRevision.includes('See submission') && (
              <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-700">Suggested Revision to Share</h3>
                  <button 
                    onClick={() => copyToClipboard(current.suggestedRevision, 'revision')}
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <Copy size={14} /> Copy
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-gray-700 text-sm leading-relaxed border">
                  {current.suggestedRevision}
                </div>
                {current.suggestedRevision.includes('[') && (
                  <p className="text-xs text-amber-600 mt-2">⚠️ Brackets indicate info you need to get from your conversation</p>
                )}
                {copiedMessage === 'revision' && (
                  <p className="text-xs text-green-600 mt-1">Copied to clipboard!</p>
                )}
              </div>
            )}

            {/* Questions to Ask */}
            {current.followUpQuestions.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
                <h3 className="font-semibold text-gray-700 mb-2">Questions to Ask in Your Conversation</h3>
                <ul className="space-y-2">
                  {current.followUpQuestions.map((q, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-700">
                      <span className="text-blue-600 font-medium">{i + 1}.</span>
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* UPDATED VERSION - Input from organizer */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4 border-2 border-purple-300">
              <div className="flex items-center gap-2 mb-2">
                <Save size={18} className="text-purple-600" />
                <h3 className="font-semibold text-gray-700">Updated Version (After Your Conversation)</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3">After talking with the member, paste the final approved quote here:</p>
              <textarea
                value={current.updatedVersion}
                onChange={(e) => updateField('updatedVersion', e.target.value)}
                placeholder="Paste the updated, member-approved quote here after your conversation..."
                className="w-full h-32 p-3 border rounded-lg text-sm resize-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400"
              />
              <div className="mt-3">
                <label className="text-sm font-medium text-gray-700">Notes from conversation:</label>
                <textarea
                  value={current.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Any notes about your conversation, what they said, what still needs follow-up..."
                  className="w-full h-20 p-3 border rounded-lg text-sm resize-none mt-1 focus:ring-2 focus:ring-purple-300 focus:border-purple-400"
                />
              </div>
            </div>
          </>
        )}

        {/* Quick Nav */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-700 mb-2 text-sm">All Submissions</h3>
          <div className="flex flex-wrap gap-2">
            {submissions.map((s, i) => {
              const score = s.analysis.challenge.score + s.analysis.choice.score + 
                           s.analysis.outcome.score + s.analysis.invitation.score +
                           s.analysis.metaNarrative.score;
              const isDup = s.overallAssessment.includes('DUPLICATE');
              const hasUpdate = s.updatedVersion && s.updatedVersion.trim().length > 0;
              return (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-8 h-8 rounded text-xs font-medium relative ${
                    i === currentIndex 
                      ? 'ring-2 ring-blue-500' 
                      : ''
                  } ${
                    isDup 
                      ? 'bg-gray-200 text-gray-400' 
                      : score >= 22 
                        ? 'bg-green-100 text-green-700' 
                        : score >= 15 
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                  }`}
                >
                  {i + 1}
                  {hasUpdate && <span className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full"></span>}
                </button>
              );
            })}
          </div>
          <div className="flex gap-4 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-100 rounded"></span> Ready</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-100 rounded"></span> Almost</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-100 rounded"></span> Needs Work</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-200 rounded"></span> Duplicate</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-white border rounded relative"><span className="absolute -top-1 -right-1 w-2 h-2 bg-purple-500 rounded-full"></span></span> Has Update</span>
          </div>
        </div>

        {/* Meta-narrative reference */}
        <div className="bg-white rounded-lg shadow-sm p-4 mt-4">
          <h3 className="font-semibold text-gray-700 mb-2 text-sm">Meta-Narrative Reference</h3>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="bg-purple-50 p-2 rounded">
              <span className="font-semibold text-purple-800">Democracy for & by the people</span>
              <p className="text-purple-600 mt-1">Voting, speaking at hearings, holding officials accountable, "our power," "use your voice"</p>
            </div>
            <div className="bg-blue-50 p-2 rounded">
              <span className="font-semibold text-blue-800">Solidarity & organizing</span>
              <p className="text-blue-600 mt-1">Isolation→belonging, "together," "not alone," neighbors, comrades, fighting alongside others</p>
            </div>
            <div className="bg-green-50 p-2 rounded">
              <span className="font-semibold text-green-800">Shared thriving & justice</span>
              <p className="text-green-600 mt-1">Healthcare, housing, wages, schools, resources "that should be guaranteed," caring for each other</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuoteReviewTool;
