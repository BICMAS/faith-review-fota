export type Area = {
  id: string;
  name: string;
  c: string; // glass colour
  s: string[]; // short labels for each question
  lede: string;
  v: [string, string]; // verse text, reference
  q: string[]; // three questions
  t: string[]; // next steps for Cold, Lukewarm, Hot
};

export const AREAS: Area[] = [
{id:'bib',name:'Bible study',c:'#2f5bd3',s:['Bible reading','Bible study','obeying the Word'],lede:'How the Word of God shaped your life this year.',v:['Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.','2 Timothy 2:15'],
q:['How regularly did you read your Bible this year?','How deeply did you study the Bible, beyond simply reading it?','How well did you obey and apply what you read?'],
t:['Read one chapter a day, starting with the Gospel of John, and write down one thing God shows you.','Follow a reading plan through a whole book of the Bible, and use a study guide or commentary.','Teach or lead a Bible study for others, or read through the whole Bible next year.']},
{id:'pra',name:'Prayer and worship',c:'#7a2ab8',s:['personal prayer','private worship','turning to God first'],lede:'Your time talking with God and honouring him.',v:['O come, let us worship and bow down: let us kneel before the LORD our maker.','Psalm 95:6'],
q:['How consistent was your personal prayer life this year?','How often did you worship God on your own, outside church services?','How quickly did you turn to God in prayer when facing problems or decisions?'],
t:['Set a fixed time each day, even ten minutes, to pray and give thanks.','Keep a prayer list and a short time of praise or worship songs in your daily routine.','Join or lead a prayer group, or add a weekly hour of extended prayer.']},
{id:'wit',name:'Witnessing and evangelism',c:'#0b8aa3',s:['sharing the gospel','praying for unbelievers','living as a witness'],lede:'Sharing Jesus with the people around you.',v:['Go ye into all the world, and preach the gospel to every creature.','Mark 16:15'],
q:['How often did you share the gospel with someone this year?','How often did you pray by name for people who don’t know Jesus?','How well did your life show Christ to people at work, school or home?'],
t:['Write down three people who don’t know Jesus and pray for them by name every day.','Practise telling your testimony in two minutes, and share it with one person this month.','Join your church’s outreach or evangelism team, or disciple someone who has just believed.']},
{id:'fas',name:'Fasting and personal retreats',c:'#c98a12',s:['fasting','personal retreats','seeking God in fasting'],lede:'Setting time apart to seek God.',v:['Come ye yourselves apart into a desert place, and rest a while.','Mark 6:31'],
q:['How often did you fast this year?','How often did you take time away for a personal retreat with God?','How well did your fasting draw you closer to God, rather than becoming a routine?'],
t:['Start with a one-meal fast once a month, and spend that mealtime in prayer and the Word.','Set a regular fasting day each week or month, and plan a half-day retreat with your Bible and journal.','Plan a longer season of fasting and prayer, or a full-day retreat each quarter.']},
{id:'giv',name:'Giving and charitable causes',c:'#c2253f',s:['giving to God’s work','helping those in need','cheerful giving'],lede:'Honouring God with what you have.',v:['It is more blessed to give than to receive.','Acts 20:35'],
q:['How faithfully did you give to God’s work through your church this year?','How often did you give to charitable causes or people in need?','How cheerfully and willingly did you give?'],
t:['Decide on a regular amount you can give gladly, and set it aside first when you are paid.','Choose one charitable cause or family in need to support regularly next year.','Look for ways to give beyond your usual pattern, and encourage others to be generous.']},
{id:'fel',name:'Fellowship and community',c:'#1a9466',s:['fellowship','serving in a group or unit','community involvement'],lede:'Belonging to God’s people and serving your community.',v:['Bear ye one another’s burdens, and so fulfil the law of Christ.','Galatians 6:2'],
q:['How often did you meet with other believers for fellowship outside Sunday service?','How involved were you in a home cell, group, unit or department in your church?','How often did you help or support people in your community?'],
t:['Join a home cell or small group, and attend at least three meetings.','Volunteer in a church unit or department, and visit or call one member each week.','Lead or host a group, or start a community project with other believers.']},
{id:'chu',name:'Church attendance',c:'#d9480f',s:['Sunday services','midweek meetings','being attentive in church'],lede:'Gathering with your church family.',v:['I was glad when they said unto me, Let us go into the house of the LORD.','Psalm 122:1'],
q:['How regularly did you attend Sunday services this year?','How often did you attend midweek services, Bible study or prayer meetings?','How punctual and attentive were you during services?'],
t:['Commit to Sunday service every week for the next month, and ask a friend to go with you.','Add one midweek service or prayer meeting each week, and arrive early to pray.','Take notes on sermons, and welcome newcomers or serve during services.']}
];

export const SCALE = ["Poor", "Weak", "Strong", "Very strong"];

export const BANDS: [number, string][] = [
  [0, "Cold"],
  [40, "Lukewarm"],
  [70, "Hot"],
];

export const TOTAL = AREAS.reduce((n, d) => n + d.q.length, 0);

export type Answers = Record<string, number>;

/** 0-100 for an area, or null if nothing answered yet. */
export function score(d: Area, a: Answers): number | null {
  const v = d.q.map((_, i) => a[d.id + i]).filter(Boolean);
  return v.length ? Math.round(((v.reduce((x, y) => x + y, 0) / v.length - 1) / 3) * 100) : null;
}

export const band = (p: number) => BANDS.filter((b) => p >= b[0]).pop()![1];
export const bandIx = (p: number) => (p < 40 ? 0 : p < 70 ? 1 : 2);

/** The year being reviewed: in January, the year that just ended. */
export function reviewYear(now = new Date()) {
  return now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
}
