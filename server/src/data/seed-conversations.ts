export interface SeedMessage {
  role: 'model' | 'user';
  content: string;
}

export const seedConversations: Record<string, SeedMessage[]> = {
  // ─────────────────────────────────────────────
  // ATHLETE 1 — Jordan Mills (high performer, scores 75-85)
  // ─────────────────────────────────────────────

  athlete1_day1: [
    {
      role: 'model',
      content:
        "Hey Jordan, good to check in with you today. How are you feeling mentally and emotionally heading into the week?",
    },
    {
      role: 'user',
      content:
        "Honestly feeling really dialed in right now. Practice yesterday was one of those sessions where everything just clicked — I felt like I was a step ahead the whole time.",
    },
    {
      role: 'model',
      content:
        "That's a great place to be. When it clicks like that, it usually means your preparation and mindset are aligned. How did your sleep hold up last night — can you rate it on a scale of 1 to 10?",
    },
    {
      role: 'user',
      content: "I'd give it an 8. Fell asleep pretty easily, woke up once but went right back down. Felt rested.",
    },
    {
      role: 'model',
      content:
        "Solid recovery. Quality sleep is one of the biggest performance multipliers and you're clearly taking care of it. How about your energy levels today — where are they on a 1 to 10?",
    },
    {
      role: 'user',
      content:
        "Energy is around an 8 or 9. I had a good workout this morning and I'm still feeling that productive buzz, not tired from it.",
    },
    {
      role: 'model',
      content:
        "You're in a really strong state right now. How's your confidence going into the week, and is there anything specific on your mind — competition prep, a skill you're working on, anything you want to stay focused on?",
    },
    {
      role: 'user',
      content:
        "Confidence is high. I've been working on my decision-making under pressure and I can feel it improving. Just want to keep this momentum going into the game this weekend.",
    },
  ],

  athlete1_day2: [
    {
      role: 'model',
      content:
        "Jordan, checking in on day 2 — how's the momentum holding? What's your mental state like today?",
    },
    {
      role: 'user',
      content:
        "Still feeling good. Had a solid team session this afternoon — stayed sharp, communicated well. I'm in a good groove right now.",
    },
    {
      role: 'model',
      content:
        "Consistency two days in a row is worth noting — that's not luck, that's a pattern you're building. How was sleep last night, 1 to 10?",
    },
    {
      role: 'user',
      content:
        "Maybe a 7 tonight. Had a bit of trouble getting settled — lots of thoughts about the weekend game — but eventually knocked out.",
    },
    {
      role: 'model',
      content:
        "Pre-competition thoughts picking up is completely normal, especially when you care about performing well. Energy levels today — give me a number?",
    },
    {
      role: 'user',
      content: "I'd say 8. Felt sharp all session, no real dips. Nutrition was on point today too.",
    },
    {
      role: 'model',
      content:
        "Great. Confidence check — where's your belief in your preparation right now, and anything you want to work through mentally before the game?",
    },
    {
      role: 'user',
      content:
        "Confidence is solid, like a 8 out of 10. The one thing I keep coming back to is wanting to make sure I stay patient in the first few minutes — I tend to push too hard early. That's my main focus.",
    },
  ],

  athlete1_day3: [
    {
      role: 'model',
      content:
        "Day 3, Jordan. We're getting closer to game day. How are you feeling right now — mentally, emotionally?",
    },
    {
      role: 'user',
      content:
        "Really focused. I feel like I've done everything I can to prepare and now it's just about trusting it. There's some excitement mixed in but it's the good kind.",
    },
    {
      role: 'model',
      content:
        "That's exactly the headspace you want going into competition — prepared and trusting. Sleep quality last night?",
    },
    {
      role: 'user',
      content: "8 again. I'm sleeping well this week. Going to bed at the same time every night has helped.",
    },
    {
      role: 'model',
      content:
        "Consistent sleep schedule is one of the most underrated performance habits — you're managing it well. How about energy today on a 1 to 10?",
    },
    {
      role: 'user',
      content: "9. Light day today, recovery-focused, and I feel fresh. Ready to go.",
    },
    {
      role: 'model',
      content:
        "That kind of freshness going into game day is exactly what you want. How's your confidence sitting, and anything you want to lock in mentally before tomorrow?",
    },
    {
      role: 'user',
      content:
        "Confidence is high — maybe my best this week. I want to lock in my pre-game routine tonight and get a good night's sleep. I feel ready.",
    },
  ],

  athlete1_day4: [
    {
      role: 'model',
      content:
        "Game day or right after — Jordan, how are you feeling? Tell me where your head is at.",
    },
    {
      role: 'user',
      content:
        "We won. I played well, executed my role. The patience thing I was working on — it held up in the first quarter and that set the tone for me.",
    },
    {
      role: 'model',
      content:
        "That's a big deal — you identified a specific mental target and it showed up when it mattered. How'd you sleep the night before, 1 to 10?",
    },
    {
      role: 'user',
      content: "7. Pre-game night is always a bit restless for me but I got enough. Woke up feeling ready.",
    },
    {
      role: 'model',
      content:
        "A 7 on a pre-game night is pretty good — a lot of athletes drop lower. Energy level today going into or coming out of competition?",
    },
    {
      role: 'user',
      content:
        "Through the roof before — probably a 9 or 10. After the win I'm a bit drained physically but mentally still buzzing.",
    },
    {
      role: 'model',
      content:
        "That post-competition buzz is real. Confidence after today's performance — where does it land, and what are you taking into the next training block?",
    },
    {
      role: 'user',
      content:
        "Confidence is at a 9. I want to keep building on the patience piece. It's becoming a real strength and I want to keep developing it.",
    },
  ],

  athlete1_day5: [
    {
      role: 'model',
      content:
        "Post-game day 5 — how's the recovery going mentally and emotionally, Jordan?",
    },
    {
      role: 'user',
      content:
        "Feeling recovered and motivated. Good film session today, some things to clean up but mostly reinforced that my reads were right. Good feeling.",
    },
    {
      role: 'model',
      content:
        "Using film to reinforce process over outcome is a sign of a mature competitor. Sleep recovery after the game — how did it rate?",
    },
    {
      role: 'user',
      content: "8. Slept really well actually, deeper than usual. Body needed it.",
    },
    {
      role: 'model',
      content:
        "That deep recovery sleep after competition is the body doing its job. Energy levels today on a 1 to 10?",
    },
    {
      role: 'user',
      content: "About a 7. A little physically tired still but mentally engaged and ready to get back to work.",
    },
    {
      role: 'model',
      content:
        "That balance of physical rest and mental readiness is a good sign. How's your confidence for the next training block, and anything you want to address mentally before then?",
    },
    {
      role: 'user',
      content:
        "Really high. I think I'm in the best headspace I've been in this season. Just want to keep the routine consistent — sleep, prep, compete. It's working.",
    },
  ],

  athlete1_day6: [
    {
      role: 'model',
      content:
        "Day 6, Jordan. Deep into a strong week — how are you feeling going into the final stretch?",
    },
    {
      role: 'user',
      content:
        "Feeling locked in. Had a great technical session today, focused on some fine details. I feel like I'm getting sharper each day this week.",
    },
    {
      role: 'model',
      content:
        "Progressive sharpening throughout a week is exactly what good training looks like. Sleep last night — 1 to 10?",
    },
    {
      role: 'user',
      content: "8. Solid. Routine is pretty dialed in at this point.",
    },
    {
      role: 'model',
      content:
        "That consistency matters more than any single great night. Energy check — where are you today?",
    },
    {
      role: 'user',
      content: "8 as well. Feeling fresh and sharp — recovery has been good.",
    },
    {
      role: 'model',
      content:
        "Top of your range consistently — that's a great pattern. How's your confidence today, and what's the one thing you're most focused on heading into the next competition?",
    },
    {
      role: 'user',
      content:
        "Confidence is really strong. The one thing I'm focused on is executing my first-touch decision faster — I want to be even more automatic in those moments. That's my edge right now.",
    },
  ],

  athlete1_day7: [
    {
      role: 'model',
      content:
        "End of the week, Jordan. Checking in on how you're wrapping up mentally — how does this week feel in summary?",
    },
    {
      role: 'user',
      content:
        "One of my better weeks this season. Good game, good training, and I feel like my mental game has genuinely leveled up. The pre-game routines are making a real difference.",
    },
    {
      role: 'model',
      content:
        "That sense of leveling up is exactly what this work is supposed to feel like. Sleep last night to close out the week?",
    },
    {
      role: 'user',
      content: "8. Consistent to the end. Proud of that actually.",
    },
    {
      role: 'model',
      content:
        "You should be — sleep consistency is a discipline. Energy going into the weekend on a 1 to 10?",
    },
    {
      role: 'user',
      content: "8 or 9. Ready to rest a bit but feeling full. Not depleted.",
    },
    {
      role: 'model',
      content:
        "Finishing a high week feeling full rather than empty — that's sustainable high performance. Confidence heading into next week, and one thing you want to carry forward?",
    },
    {
      role: 'user',
      content:
        "Confidence is at a 9. What I want to carry forward is the trust piece — trusting my preparation instead of trying to force things. That mindset is the difference for me.",
    },
  ],

  // ─────────────────────────────────────────────
  // ATHLETE 2 — Sam Chen (mid performer, scores 55-65)
  // ─────────────────────────────────────────────

  athlete2_day1: [
    {
      role: 'model',
      content:
        "Hey Sam, let's check in — how are you feeling mentally and emotionally today?",
    },
    {
      role: 'user',
      content:
        "I'm alright. A little tired from last week's load but managing. Nothing major going on mentally, just trying to stay on top of everything.",
    },
    {
      role: 'model',
      content:
        "Managing a heavy training load while staying steady is a real skill. How did you sleep last night — what would you rate it 1 to 10?",
    },
    {
      role: 'user',
      content: "About a 6. Woke up a couple times, not the deepest sleep. Decent enough to function.",
    },
    {
      role: 'model',
      content:
        "A 6 can still get you through but it adds up over time. How are your energy levels today — 1 to 10?",
    },
    {
      role: 'user',
      content:
        "Maybe a 6 as well. I'm not dragging but I'm not bouncing either. Just sort of steady in the middle.",
    },
    {
      role: 'model',
      content:
        "Steady is a valid and honest place to be — better than masking fatigue. How's your confidence right now, and is there anything specific weighing on you this week?",
    },
    {
      role: 'user',
      content:
        "Confidence is okay, like a 6 out of 10. The training volume has been high and I guess I'm wondering if I'm actually improving or just accumulating fatigue. That's the thing on my mind.",
    },
  ],

  athlete2_day2: [
    {
      role: 'model',
      content:
        "Day 2, Sam. How are you doing today — what's the mental and emotional temperature?",
    },
    {
      role: 'user',
      content:
        "A bit better than yesterday actually. Had a decent session today. Not great, not bad — just solid. I'll take it.",
    },
    {
      role: 'model',
      content:
        "Solid is worth recognizing, especially in a heavy training block. Sleep last night — rate it for me?",
    },
    {
      role: 'user',
      content: "A 6, same as before. It's been pretty consistent at that level this week.",
    },
    {
      role: 'model',
      content:
        "Consistent is useful data — it means something systemic might be affecting it rather than one-off factors. Energy today on a 1 to 10?",
    },
    {
      role: 'user',
      content: "Felt like a 6 going in but got up to a 7 by mid-session. Needed the warm-up to get going.",
    },
    {
      role: 'model',
      content:
        "That progressive warm-up effect is common when you're slightly under-recovered. Confidence today, and anything in particular on your mind?",
    },
    {
      role: 'user',
      content:
        "A bit better than yesterday — maybe a 6.5. I'm stressed about the training load but I talked to a teammate about it and that helped. Just need to get through this block.",
    },
  ],

  athlete2_day3: [
    {
      role: 'model',
      content:
        "Sam, day 3 check-in — how's the mental and emotional state today?",
    },
    {
      role: 'user',
      content:
        "Feeling okay. Still a bit fatigued but I'm staying composed. Tried to focus on quality over quantity in practice today.",
    },
    {
      role: 'model',
      content:
        "Quality focus during a fatigue block is smart management. Sleep last night — 1 to 10?",
    },
    {
      role: 'user',
      content: "A 7 this time. Went to bed earlier and that seemed to help. Felt a bit more rested.",
    },
    {
      role: 'model',
      content:
        "A 7 is a nice improvement — going to bed earlier is one of the most effective sleep interventions. Energy today?",
    },
    {
      role: 'user',
      content: "Maybe a 6.5. Better than day one, still not at full capacity. But I felt present in practice.",
    },
    {
      role: 'model',
      content:
        "Being present even in a depleted state is a skill not everyone has. Confidence today — where's it at, and anything on your mind?",
    },
    {
      role: 'user',
      content:
        "Confidence is around a 6. I made a couple nice plays today which helped. The fatigue concern is still there but I'm not spiraling about it like I was Monday.",
    },
  ],

  athlete2_day4: [
    {
      role: 'model',
      content:
        "Checking in on day 4, Sam — middle of the week. How are you feeling?",
    },
    {
      role: 'user',
      content:
        "Midweek fatigue is real today. Tough session — the body is feeling it. Mentally I'm staying focused but physically it's a grind.",
    },
    {
      role: 'model',
      content:
        "When the physical grind is real, mental steadiness becomes the whole job. Sleep last night — give me a number?",
    },
    {
      role: 'user',
      content: "6.5. Not bad, not great. My body is tired enough that I fall asleep fast but I don't feel fully rested.",
    },
    {
      role: 'model',
      content:
        "That's a common pattern mid-block — fast asleep but not fully recovered. Energy today on 1 to 10?",
    },
    {
      role: 'user',
      content: "5, maybe 5.5. Lower than earlier in the week. This is the hard part of the training cycle.",
    },
    {
      role: 'model',
      content:
        "Recognizing where you are in the cycle is a sign of self-awareness. Confidence — how's it holding up, and what's keeping you going right now?",
    },
    {
      role: 'user',
      content:
        "Confidence is a 5 or 6. What's keeping me going is knowing this block has an end date. I can see it from here. Just staying with the process.",
    },
  ],

  athlete2_day5: [
    {
      role: 'model',
      content:
        "Day 5, Sam. How are you doing — mental and emotional check?",
    },
    {
      role: 'user',
      content:
        "Feeling a slight lift today. The hard sessions are behind me for the week and the load is lighter today. Mentally I feel a bit more myself.",
    },
    {
      role: 'model',
      content:
        "A lighter day after a hard block is important recovery — glad it's registering mentally too. Sleep last night?",
    },
    {
      role: 'user',
      content: "A 7. Better. The previous night's extra sleep carried over I think.",
    },
    {
      role: 'model',
      content:
        "Sleep debt does recover with consistent effort — you're tracking it in the right direction. Energy today on a 1 to 10?",
    },
    {
      role: 'user',
      content: "A 7 as well. Feels like I'm coming back online a bit. Good timing.",
    },
    {
      role: 'model',
      content:
        "Good timing is good management. Confidence as the week winds down — where's it sitting, and what's on your mind heading into the weekend?",
    },
    {
      role: 'user',
      content:
        "Confidence is a solid 6.5, trending up. I'm heading into the weekend thinking about getting real rest and resetting for next week. Stress is lower today.",
    },
  ],

  athlete2_day6: [
    {
      role: 'model',
      content:
        "Day 6 — how are you feeling today, Sam?",
    },
    {
      role: 'user',
      content:
        "Better than the middle of the week for sure. Had a good technical session — focused, not rushed. I feel like I'm finding my rhythm again.",
    },
    {
      role: 'model',
      content:
        "Rhythm returning after a heavy block is a good sign your recovery is working. Sleep last night — 1 to 10?",
    },
    {
      role: 'user',
      content: "A 7. Still consistent. I'll take it.",
    },
    {
      role: 'model',
      content:
        "Consistently 7 is a solid baseline. Energy today?",
    },
    {
      role: 'user',
      content: "About a 7. Felt engaged in practice today, not just going through the motions.",
    },
    {
      role: 'model',
      content:
        "That shift from going through the motions to feeling engaged is meaningful. Where's your confidence, and what are you thinking about heading into next week?",
    },
    {
      role: 'user',
      content:
        "Confidence is around a 6.5 to 7. I feel like I got through the hard part of this block and that's something to build on. Just want to stay consistent next week.",
    },
  ],

  athlete2_day7: [
    {
      role: 'model',
      content:
        "Last day of the week, Sam. How's the mental state going into the weekend?",
    },
    {
      role: 'user',
      content:
        "Relieved more than anything. It was a tough week but I got through it without falling apart. That actually feels like a win right now.",
    },
    {
      role: 'model',
      content:
        "Getting through a hard block with your composure intact is absolutely a win. Sleep last night — how'd it rate?",
    },
    {
      role: 'user',
      content: "A 7. Solid ending to the week on the sleep side. Going to try to get an 8 this weekend.",
    },
    {
      role: 'model',
      content:
        "That's a good plan — weekend recovery sleep can rebuild the reserves you spent. Energy to close out the week?",
    },
    {
      role: 'user',
      content: "About a 6.5. Not full but not empty. I have enough left to feel like I finished strong.",
    },
    {
      role: 'model',
      content:
        "Finishing with something in the tank is good competition-week management. Confidence as you look back on this week and ahead to the next?",
    },
    {
      role: 'user',
      content:
        "I'd say a 6.5. I know I'm not at peak right now but I also know I'm building toward something. That helps me stay confident even when the numbers are just decent.",
    },
  ],

  // ─────────────────────────────────────────────
  // ATHLETE 3 — Alex Rivera (trending DOWN: 70 → 35 over 7 days)
  // ─────────────────────────────────────────────

  athlete3_day1: [
    {
      role: 'model',
      content:
        "Hey Alex, checking in — how are you doing today mentally and emotionally?",
    },
    {
      role: 'user',
      content:
        "Doing okay I think. There's some anxiety building about how the season is going to go, but I'm managing. Just trying not to overthink it.",
    },
    {
      role: 'model',
      content:
        "Pre-season anxiety is really common — it means you care about what's coming. How'd you sleep last night? 1 to 10?",
    },
    {
      role: 'user',
      content: "About a 7. Some thoughts running before I fell asleep but eventually went out fine.",
    },
    {
      role: 'model',
      content:
        "A 7 with some pre-sleep thoughts is pretty normal, especially with a new season approaching. Energy levels today?",
    },
    {
      role: 'user',
      content: "Around a 7. Practiced well today, feeling physically good at least.",
    },
    {
      role: 'model',
      content:
        "That physical readiness is a real foundation. Confidence today, and is the anxiety about anything specific or more general?",
    },
    {
      role: 'user',
      content:
        "Confidence is maybe a 6.5. The anxiety is mostly general — wondering if I'm good enough, will I get enough playing time, that kind of stuff. Nothing specific just... a lot of questions.",
    },
  ],

  athlete3_day2: [
    {
      role: 'model',
      content:
        "Day 2, Alex — how's your mental and emotional state today?",
    },
    {
      role: 'user',
      content:
        "Similar to yesterday. The anxiety is still there in the background. Had a decent practice but caught myself overthinking a few times during drills.",
    },
    {
      role: 'model',
      content:
        "Overthinking during drills is a signal that the anxiety is starting to bleed into performance space. Sleep last night — 1 to 10?",
    },
    {
      role: 'user',
      content: "A 6.5. The thoughts before bed are getting a bit louder. It's taking longer to settle.",
    },
    {
      role: 'model',
      content:
        "That pattern of an active mind resisting sleep is worth watching. Energy today — how'd it rate?",
    },
    {
      role: 'user',
      content: "About a 6 or 7. Enough to get through but I feel a little heavy, like something is sitting on me.",
    },
    {
      role: 'model',
      content:
        "That 'heaviness' often has an emotional component alongside the physical. Confidence today, and what's the main thing that's been weighing on you?",
    },
    {
      role: 'user',
      content:
        "Confidence is around a 6. I keep comparing myself to other players on the team and it's not helping. I know I shouldn't do it but it just happens.",
    },
  ],

  athlete3_day3: [
    {
      role: 'model',
      content:
        "Alex, day 3 — how are you feeling today?",
    },
    {
      role: 'user',
      content:
        "Rough night. Sleep was bad and I'm feeling it today. Confidence took a hit in practice too — made some mistakes that I don't usually make.",
    },
    {
      role: 'model',
      content:
        "When sleep slips it almost always affects precision and confidence. Can you rate the sleep last night specifically — 1 to 10?",
    },
    {
      role: 'user',
      content: "A 5. Woke up at 3am and couldn't get back to sleep for a while. Mind was going.",
    },
    {
      role: 'model',
      content:
        "A 5 with a middle-of-night wake is meaningful — that pattern often signals elevated stress. Energy today on a 1 to 10?",
    },
    {
      role: 'user',
      content: "About a 5. I had coffee to get through practice but I felt slow. The mistakes felt worse because of that.",
    },
    {
      role: 'model',
      content:
        "Mistakes feel amplified when we're tired — the self-critic gets louder. How's your confidence sitting, and what happened in practice that stuck with you?",
    },
    {
      role: 'user',
      content:
        "Confidence is down, maybe a 5. I dropped something I've been clean on for weeks. Coach noticed. I know it's probably fatigue but it's hard not to question myself right now.",
    },
  ],

  athlete3_day4: [
    {
      role: 'model',
      content:
        "Checking in on day 4, Alex — how are you today?",
    },
    {
      role: 'user',
      content:
        "Not great. We had a game and it didn't go well for me personally. I made errors at key moments and I can't stop thinking about it.",
    },
    {
      role: 'model',
      content:
        "A difficult game can really stick. Let's work through it carefully. First — sleep before the game, 1 to 10?",
    },
    {
      role: 'user',
      content: "A 5 again. Pre-game anxiety kept me up. I knew before the game that I wasn't in a good headspace.",
    },
    {
      role: 'model',
      content:
        "Knowing you weren't right and having to compete anyway is a hard spot. Energy during the game and after — where was it?",
    },
    {
      role: 'user',
      content:
        "Energy was okay physically, maybe a 6, but mentally I felt scattered. Like I was playing with static in my head the whole time.",
    },
    {
      role: 'model',
      content:
        "That mental static in competition is often anxiety bleeding into focus. Confidence right now — where is it, and what are you telling yourself about the game?",
    },
    {
      role: 'user',
      content:
        "Confidence is low, like a 4. I keep replaying the mistakes. I'm trying not to spiral but it's hard. I'm starting to wonder if I'm actually good enough for this level.",
    },
  ],

  athlete3_day5: [
    {
      role: 'model',
      content:
        "Alex, day 5 — I want to check in carefully today. How are you doing?",
    },
    {
      role: 'user',
      content:
        "Honestly not well. The bad game is still with me. Coach pulled me aside after practice and gave me feedback that was hard to hear, even though I know it was meant to help.",
    },
    {
      role: 'model',
      content:
        "Receiving critical feedback when you're already down is really difficult. I want to come back to that. First — sleep last night, 1 to 10?",
    },
    {
      role: 'user',
      content: "A 4. Barely slept. Mind wouldn't stop. I just kept going over everything — the game, the feedback, all of it.",
    },
    {
      role: 'model',
      content:
        "A 4 with a racing mind is a sign your stress system is running high. Energy today?",
    },
    {
      role: 'user',
      content: "Maybe a 4 or 5. I'm running on fumes. Practice felt like moving through mud.",
    },
    {
      role: 'model',
      content:
        "You're carrying a lot right now — poor sleep, a hard performance, difficult feedback. Confidence today — and I really want to know, what's the thing that's weighing on you most right now?",
    },
    {
      role: 'user',
      content:
        "Confidence is a 3 or 4. Honestly the thing weighing on me most is that I don't know if I belong here. The coach's feedback felt like confirmation of what I've been scared of. I'm stressed and I can't sleep and it's all piling up.",
    },
  ],

  athlete3_day6: [
    {
      role: 'model',
      content:
        "Alex, I'm really glad you're checking in today. How are you doing — and I mean really?",
    },
    {
      role: 'user',
      content:
        "Not good. I had another terrible night, low energy, and I skipped the optional session today because I just couldn't face it. I don't know what's happening to me.",
    },
    {
      role: 'model',
      content:
        "Thank you for telling me that. Skipping and struggling to face things is an important signal. Sleep last night — 1 to 10?",
    },
    {
      role: 'user',
      content: "A 3. Maybe 4 hours total. I keep waking up with this anxious feeling in my chest and I can't shake it.",
    },
    {
      role: 'model',
      content:
        "Physical anxiety symptoms during sleep are serious and I want to make sure you're getting support. Energy today — where is it?",
    },
    {
      role: 'user',
      content: "A 3. I feel depleted in a way that's different from training fatigue. This is something else.",
    },
    {
      role: 'model',
      content:
        "You're right to notice that distinction — this does sound like more than training load. Confidence today — and is there anyone you've been able to talk to about what you're going through?",
    },
    {
      role: 'user',
      content:
        "Confidence is maybe a 2 or 3. I haven't really talked to anyone — I don't want to seem weak. But I'm genuinely struggling and I don't know how to make it stop.",
    },
  ],

  athlete3_day7: [
    {
      role: 'model',
      content:
        "Alex, I need to ask you directly — how are you doing today? I've been watching your check-ins this week and I'm concerned.",
    },
    {
      role: 'user',
      content:
        "I'm at a real low point. I barely slept again, I'm exhausted, and honestly I've been thinking about whether it's worth continuing at all. Like maybe I should just quit.",
    },
    {
      role: 'model',
      content:
        "I hear you, and I want you to know that what you're feeling right now is real and it matters. Thoughts about quitting, exhaustion, anxiety that won't stop — this is beyond what mental performance tools alone should address. Have you spoken with anyone — a coach, a counselor, a trusted person in your life — about how serious this has gotten?",
    },
    {
      role: 'user',
      content: "No. I keep thinking I can push through it myself but it's not working. Last night was maybe 3 hours of sleep.",
    },
    {
      role: 'model',
      content:
        "Three hours of sleep, thoughts about quitting, and chest anxiety that won't ease — I want to be honest with you: this needs more than a check-in session. Energy today on a 1 to 10, and then I want to talk about a next step.",
    },
    {
      role: 'user',
      content: "A 2. I came to practice today and I don't even know how. I just don't know what to do.",
    },
    {
      role: 'model',
      content:
        "The fact that you showed up and that you're checking in honestly is important — it means part of you is still fighting. I strongly encourage you to reach out today to someone who can provide real support: a sport psychologist, a counselor, or your team's mental health resource if one exists. You don't have to handle this alone. Where's your confidence right now, and will you commit to reaching out to one person today?",
    },
    {
      role: 'user',
      content:
        "Confidence is maybe a 1 or 2. I feel like I've lost myself. But yeah... I think I do need to talk to someone. I'll try to reach out to the team counselor today. I didn't want to admit it needed to be that serious.",
    },
  ],

  // ─────────────────────────────────────────────
  // ATHLETE 4 — Casey Thompson (variable performer, scores 40-80)
  // ─────────────────────────────────────────────

  athlete4_day1: [
    {
      role: 'model',
      content:
        "Hey Casey, checking in — how are you feeling today mentally and emotionally?",
    },
    {
      role: 'user',
      content:
        "Today is actually a good day. Had a great practice and I feel locked in. When it's good it's really good with me, I just wish it was more consistent.",
    },
    {
      role: 'model',
      content:
        "That self-awareness about consistency is actually a really useful starting point. Sleep last night — 1 to 10?",
    },
    {
      role: 'user',
      content: "A 7. Slept pretty well, had a normal night. No weird schedule stuff getting in the way.",
    },
    {
      role: 'model',
      content:
        "Normal and 7 is solid. Energy levels today on a 1 to 10?",
    },
    {
      role: 'user',
      content: "An 8 or 9. When I sleep okay and the external stuff is quiet I have a lot of energy. Today felt like that.",
    },
    {
      role: 'model',
      content:
        "What does 'external stuff' look like when it's not quiet — can you tell me more about what affects you, and how's your confidence today?",
    },
    {
      role: 'user',
      content:
        "Confidence is an 8 today. The external stuff is mostly family stress and some academic pressure — when those are bad it leaks into training. Today was a quiet day on all fronts so I feel good.",
    },
  ],

  athlete4_day2: [
    {
      role: 'model',
      content:
        "Day 2, Casey — how's the mental state today?",
    },
    {
      role: 'user',
      content:
        "Tougher day. Had a difficult conversation with my family last night and I came into practice carrying that. Couldn't really separate it.",
    },
    {
      role: 'model',
      content:
        "That's a hard thing to navigate — personal stress and performance don't always stay in separate boxes. Sleep last night — 1 to 10?",
    },
    {
      role: 'user',
      content: "A 4. The conversation went late and I was upset. Didn't fall asleep until after 2am.",
    },
    {
      role: 'model',
      content:
        "A 4 after a difficult night is tough to recover from in one day. Energy today?",
    },
    {
      role: 'user',
      content: "About a 4 or 5. I went through the motions in practice. Physically present but not really there.",
    },
    {
      role: 'model',
      content:
        "That disconnect between physical and mental presence is real and it makes sense after last night. Confidence today — where is it, and how are you processing the family situation?",
    },
    {
      role: 'user',
      content:
        "Confidence is a 4. It's hard to feel confident about sport when other areas of life feel chaotic. I'm not falling apart, just affected. I need to find a way to compartmentalize better.",
    },
  ],

  athlete4_day3: [
    {
      role: 'model',
      content:
        "Casey, day 3 — where are you today?",
    },
    {
      role: 'user',
      content:
        "Bounced back a bit. The family thing is still there but it didn't dominate my thinking today. Got a decent night of sleep and that helped a lot.",
    },
    {
      role: 'model',
      content:
        "Sleep as a reset mechanism — you're experiencing it directly. What did you rate it, 1 to 10?",
    },
    {
      role: 'user',
      content: "A 7. Big jump from the night before. I made a point of getting off my phone and it made a difference.",
    },
    {
      role: 'model',
      content:
        "That's a deliberate choice that paid off — that's self-regulation in action. Energy today?",
    },
    {
      role: 'user',
      content: "A 7 as well. Felt more like myself. Made some good plays and the coach noticed.",
    },
    {
      role: 'model',
      content:
        "When coaches notice it usually means you were competing with your whole self. Confidence today — and what's the pattern you're starting to notice about what affects your good and bad days?",
    },
    {
      role: 'user',
      content:
        "Confidence is a 7. The pattern is pretty clear to me now — when outside stress is high and sleep is bad, I'm a mess. When I can manage those two things, I'm a completely different athlete.",
    },
  ],

  athlete4_day4: [
    {
      role: 'model',
      content:
        "Midweek check-in, Casey — how's today going?",
    },
    {
      role: 'user',
      content:
        "Really up today, honestly. Had a great session, feel focused, and there's a big game coming up that I'm excited about rather than anxious about. Good energy.",
    },
    {
      role: 'model',
      content:
        "Excited rather than anxious about a big game — that's an important mental shift. Sleep last night?",
    },
    {
      role: 'user',
      content: "An 8. Best night this week. Went to bed early, fell asleep fast, slept through.",
    },
    {
      role: 'model',
      content:
        "An 8 going into game prep — you're in good shape. Energy today on a 1 to 10?",
    },
    {
      role: 'user',
      content: "A 9. It's one of those days where I feel like I can do anything. I want to compete right now.",
    },
    {
      role: 'model',
      content:
        "That's peak activation. Confidence going into the game, and is there anything you want to make sure you carry into your performance mentally?",
    },
    {
      role: 'user',
      content:
        "Confidence is a 9. I want to carry this feeling of being excited rather than scared — that's been my whole thing this week. When I flip that switch, I perform.",
    },
  ],

  athlete4_day5: [
    {
      role: 'model',
      content:
        "Day 5, Casey — how did the game go, and how are you feeling today?",
    },
    {
      role: 'user',
      content:
        "Game went well for us as a team but I had a mixed personal performance. First half was great, second half I lost focus after one mistake. Classic me.",
    },
    {
      role: 'model',
      content:
        "That first-to-second-half shift after a mistake is a pattern worth unpacking. But first — sleep after the game?",
    },
    {
      role: 'user',
      content: "A 6.5. Took a while to wind down after the game. When I compete well I have trouble shutting off.",
    },
    {
      role: 'model',
      content:
        "Post-competition arousal is real — the same system that energizes you takes time to come down. Energy today?",
    },
    {
      role: 'user',
      content: "A 6. A bit flat but okay. Normal post-game day.",
    },
    {
      role: 'model',
      content:
        "Normal and manageable. Confidence today — and let's talk about that second-half shift. What happened in your head after the mistake?",
    },
    {
      role: 'user',
      content:
        "Confidence is a 6. After the mistake I started playing not to make another one instead of playing to compete. My whole game changes when I do that — I get tight, hesitant. I know the solution but in the moment I can't always access it.",
    },
  ],

  athlete4_day6: [
    {
      role: 'model',
      content:
        "Casey, day 6 — how are you today?",
    },
    {
      role: 'user',
      content:
        "Pretty low today. Some academic stuff blew up this week that I've been ignoring and it caught up with me. Hard to think about sport when I'm stressed about that.",
    },
    {
      role: 'model',
      content:
        "Academic pressure leaking into athletic headspace is a real thing and it's worth taking seriously. Sleep last night — 1 to 10?",
    },
    {
      role: 'user',
      content: "A 4 or 5. Went to bed late working on something and then couldn't sleep when I did try. Stress-induced insomnia.",
    },
    {
      role: 'model',
      content:
        "That cycle of late-night stress work then inability to sleep is a pattern worth breaking. Energy today?",
    },
    {
      role: 'user',
      content: "A 4. I'm running low. My brain feels foggy and training feels pointless right now.",
    },
    {
      role: 'model',
      content:
        "When life outside sport feels out of control it does make sport feel pointless — that's a normal and understandable response. Confidence today — and is there anything specific you need to get stable outside of sport before you can perform inside it?",
    },
    {
      role: 'user',
      content:
        "Confidence is a 3 or 4. I need to just deal with the academic stuff first. Once I handle it I know I'll feel better — I always do. But right now everything feels like too much at once.",
    },
  ],

  athlete4_day7: [
    {
      role: 'model',
      content:
        "Last day of the week, Casey. Given how it's gone — some highs, some real lows — how are you sitting right now?",
    },
    {
      role: 'user',
      content:
        "Actually okay today. Got the academic thing sorted yesterday evening and it's like this weight lifted. Amazing how fast things can turn around when one stressor is resolved.",
    },
    {
      role: 'model',
      content:
        "That's a really important insight — one specific stressor resolved and everything else shifts. Sleep last night after resolving it?",
    },
    {
      role: 'user',
      content: "A 7. Back to a normal night. I could feel the difference the moment I got into bed.",
    },
    {
      role: 'model',
      content:
        "Mind body connection is real — resolve the mental load and the body responds. Energy today to close the week?",
    },
    {
      role: 'user',
      content:
        "A 7 or 8. Feeling good again. Had a solid training session, felt like myself. This week has been a rollercoaster but I'm ending in a decent place.",
    },
    {
      role: 'model',
      content:
        "Ending a volatile week in a good place is something to acknowledge. Confidence going into next week — and what's the one thing from this week's pattern that you want to manage better going forward?",
    },
    {
      role: 'user',
      content:
        "Confidence is back up to a 7 or 8. The one thing I want to manage better is not letting outside stuff pile up until it explodes — dealing with stressors earlier instead of avoiding them. I know my variability is mostly about that.",
    },
  ],
};
