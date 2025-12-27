import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { restaurantName, cuisine, promotionType, targetAudience, specialDetails } = body

    // Generate promotion using AI-style templates
    const promotion = generatePromotion({
      restaurantName,
      cuisine,
      promotionType,
      targetAudience,
      specialDetails
    })

    return NextResponse.json({ promotion })
  } catch (error) {
    console.error('Error generating promotion:', error)
    return NextResponse.json(
      { error: 'Failed to generate promotion' },
      { status: 500 }
    )
  }
}

interface PromotionData {
  restaurantName: string
  cuisine: string
  promotionType: string
  targetAudience: string
  specialDetails: string
}

function generatePromotion(data: PromotionData): string {
  const { restaurantName, cuisine, promotionType, targetAudience, specialDetails } = data

  const templates: Record<string, () => string> = {
    discount: () => `🎉 EXCLUSIVE PROMOTION FOR ${restaurantName.toUpperCase()} 🎉

✨ Campaign: Special Discount Offer
🍴 Cuisine: ${cuisine}
🎯 Target Audience: ${targetAudience}

📢 HEADLINE:
"Experience Exceptional ${cuisine} Cuisine at Unbeatable Prices!"

💡 PROMOTION DETAILS:
• 25% OFF entire menu for ${targetAudience}
• Valid Sunday-Thursday
• Complimentary appetizer with entree purchase
• Early bird special: Additional 10% OFF before 6 PM
${specialDetails ? `• Special: ${specialDetails}` : ''}

📱 SOCIAL MEDIA COPY:
"🍽️ Craving authentic ${cuisine}? ${restaurantName} has a special treat for you! Enjoy 25% OFF + FREE appetizer. Perfect for ${targetAudience}! Book now 👉 [LINK]

#${restaurantName.replace(/\s/g, '')} #${cuisine}Food #RestaurantDeals #Foodie"

📧 EMAIL SUBJECT LINES:
1. "Your taste buds called... they want ${cuisine} at 25% OFF!"
2. "${targetAudience}: Exclusive ${restaurantName} offer inside!"
3. "Limited time: Save big on authentic ${cuisine}"

🎨 MARKETING TIPS:
• Use high-quality food photography
• Create Instagram Reels showing signature dishes
• Partner with local food bloggers
• Send personalized SMS reminders
• Display QR codes for easy booking

⏰ CAMPAIGN DURATION: 4 weeks
💰 EXPECTED RESULTS: 30-40% increase in bookings`,

    event: () => `🎊 SPECIAL EVENT PROMOTION FOR ${restaurantName.toUpperCase()} 🎊

✨ Campaign: Exclusive Event Experience
🍴 Cuisine: ${cuisine}
🎯 Target Audience: ${targetAudience}

📢 HEADLINE:
"An Unforgettable ${cuisine} Experience Awaits!"

🎉 EVENT DETAILS:
• Event Theme: ${specialDetails || `${cuisine} Cultural Night`}
• Live entertainment & music
• Special tasting menu featuring chef's favorites
• Complimentary welcome cocktail
• Interactive cooking demonstrations
• Limited seating - RSVP required

📱 SOCIAL MEDIA CAMPAIGN:
"🎭✨ Join us for an extraordinary evening at ${restaurantName}! Experience authentic ${cuisine} with live entertainment, exclusive tastings, and unforgettable moments. Perfect for ${targetAudience}!

Limited spots available - Reserve yours now! 🎫

#${restaurantName.replace(/\s/g, '')}Event #${cuisine}Night #FoodieExperience #LocalDining"

📧 EMAIL INVITATION:
Subject: "You're Invited: Exclusive ${cuisine} Experience at ${restaurantName}"

Dear Guest,

We're thrilled to invite you to an extraordinary evening celebrating the finest ${cuisine} cuisine. This exclusive event features:
✓ Multi-course tasting menu
✓ Live cultural entertainment
✓ Meet & greet with our chef
✓ Wine/cocktail pairings
${specialDetails ? `✓ ${specialDetails}` : ''}

Tickets: $75 per person | Couples package: $130

🎨 PROMOTIONAL STRATEGY:
• Create Facebook event page
• Instagram countdown stories
• Early bird discount (first 20 bookings)
• Influencer partnerships
• Email blast to VIP list
• Local event listings

📅 TIMELINE: 6 weeks promotion | Event date: TBD
💰 GOAL: 80-100 attendees`,

    menu: () => `🍽️ NEW MENU LAUNCH FOR ${restaurantName.toUpperCase()} 🍽️

✨ Campaign: Signature Menu Introduction
🍴 Cuisine: ${cuisine}
🎯 Target Audience: ${targetAudience}

📢 HEADLINE:
"Discover Bold New Flavors at ${restaurantName}!"

🆕 LAUNCH DETAILS:
• Introducing: ${specialDetails || `Innovative ${cuisine} creations`}
• Chef-curated specialty dishes
• Limited-time launch pricing
• First 50 guests receive commemorative gift
• Exclusive tasting sessions available
• Behind-the-scenes chef stories

📱 SOCIAL MEDIA STRATEGY:
"🚀 EXCITING NEWS! ${restaurantName} just dropped something amazing!

Our new menu features incredible ${cuisine} dishes you've never experienced before. ${targetAudience}, this is for you!

👨‍🍳 Crafted by our award-winning chef
🌟 Fresh, local ingredients
💯 Launch week special pricing

Swipe to see what's cooking! 👉

#NewMenu #${restaurantName.replace(/\s/g, '')} #${cuisine}Cuisine #FoodLaunch #ChefSpecial"

📧 EMAIL ANNOUNCEMENT:
Subject: "🎉 NEW at ${restaurantName}: Flavors You'll Love!"

We've been cooking up something special...

After months of perfecting recipes, we're thrilled to unveil our new menu! Each dish tells a story of ${cuisine} culinary tradition with a modern twist.

🌟 Featured dishes:
• [Signature Dish 1]
• [Signature Dish 2]
• [Signature Dish 3]

Launch Week Special: 15% OFF all new menu items!

🎨 MARKETING PLAN:
• Professional food photography shoot
• Video series: Chef's inspiration
• Instagram Stories: Daily dish reveals
• Food blogger tasting event
• Press release to local media
• In-restaurant sampling program
• Recipe teaser videos

📅 LAUNCH TIMELINE: 2-week teaser + 4-week promotion
💰 TARGET: 50% of customers try new items`,

    seasonal: () => `🍂 SEASONAL CAMPAIGN FOR ${restaurantName.toUpperCase()} 🍂

✨ Campaign: Seasonal Celebration
🍴 Cuisine: ${cuisine}
🎯 Target Audience: ${targetAudience}

📢 HEADLINE:
"Taste the Season at ${restaurantName}!"

🌟 SEASONAL HIGHLIGHTS:
• Limited-time seasonal ${cuisine} specialties
• Fresh, locally-sourced seasonal ingredients
• Festive ambiance and decor
• Seasonal cocktails & beverages
• Family-style dining options
${specialDetails ? `• ${specialDetails}` : ''}

📱 SOCIAL MEDIA CONTENT:
"🍁 Fall in love with flavor at ${restaurantName}!

Our seasonal menu celebrates the best of ${cuisine} with fresh autumn ingredients. Perfect for ${targetAudience} looking to experience comfort and tradition!

✨ What's new:
🎃 Seasonal specialties
🍷 Curated drink pairings
🕯️ Cozy atmosphere

Book your table and taste the season!

#SeasonalDining #${restaurantName.replace(/\s/g, '')} #${cuisine}Food #FallFlavors #LocalEats"

📧 EMAIL CAMPAIGN:
Subject: "🍂 Seasonal Flavors Have Arrived at ${restaurantName}!"

The season's bounty is here!

We've created a special menu featuring the freshest seasonal ingredients, transformed into exquisite ${cuisine} dishes. Each plate captures the essence of the season.

🌟 This season only:
• Harvest-inspired appetizers
• Seasonal main courses
• Festive desserts
• Specialty cocktails

Book now: [20% OFF during launch week]

🎨 PROMOTIONAL ACTIVITIES:
• Seasonal photo contest
• "Taste of the Season" tasting menu
• Partnership with local farms
• Seasonal decor Instagram opportunities
• Weekend brunch specials
• Gift certificate promotions
• Local food festival participation

📅 CAMPAIGN DURATION: Full season (8-12 weeks)
💰 OBJECTIVES: 35% revenue increase vs. previous period`,

    loyalty: () => `💎 LOYALTY PROGRAM LAUNCH FOR ${restaurantName.toUpperCase()} 💎

✨ Campaign: VIP Rewards Program
🍴 Cuisine: ${cuisine}
🎯 Target Audience: ${targetAudience}

📢 HEADLINE:
"Join the ${restaurantName} Family - Where Every Visit Rewards You!"

🏆 PROGRAM BENEFITS:
• Earn 1 point per $1 spent
• 100 points = $10 reward
• Birthday month: Double points
• Exclusive menu previews
• Priority reservations
• Members-only events
• Free appetizer on signup
${specialDetails ? `• ${specialDetails}` : ''}

📱 SOCIAL MEDIA LAUNCH:
"💫 Exciting announcement for our ${restaurantName} family!

Introducing our NEW Loyalty Rewards Program! Because ${targetAudience} deserve to be celebrated every time you dine with us.

🎁 Sign up now and get:
✓ Instant free appetizer
✓ Points on every visit
✓ Exclusive perks
✓ VIP treatment

Your favorite ${cuisine} spot just got even better! Join today 👉 [LINK]

#LoyaltyProgram #${restaurantName.replace(/\s/g, '')}VIP #RewardsProgram #FoodieRewards"

📧 LAUNCH EMAIL:
Subject: "🎉 You're Invited to Our VIP Club!"

Dear Valued Guest,

Thank you for being part of the ${restaurantName} family! We're launching something special just for you - our exclusive Loyalty Rewards Program.

Every visit now earns you rewards:
🌟 Points with every purchase
🎂 Birthday surprises
🎫 Exclusive event invitations
⭐ VIP perks and priority service

Join free today and receive an immediate welcome reward!

[JOIN NOW BUTTON]

🎨 MARKETING STRATEGY:
• In-restaurant signup stations with tablets
• QR codes on receipts and tables
• Staff training on program benefits
• Monthly member newsletter
• Tiered rewards system
• Referral bonuses
• Mobile app integration
• Gamification elements

📅 ROLLOUT PLAN: Soft launch (2 weeks) + Full launch (ongoing)
💰 GOALS: 40% customer signup rate, 25% repeat visit increase`,

    social: () => `📱 SOCIAL MEDIA CAMPAIGN FOR ${restaurantName.toUpperCase()} 📱

✨ Campaign: Digital Engagement Blitz
🍴 Cuisine: ${cuisine}
🎯 Target Audience: ${targetAudience}

📢 HEADLINE:
"Follow the Flavor - Join the ${restaurantName} Social Community!"

🚀 CAMPAIGN ELEMENTS:

📸 INSTAGRAM STRATEGY:
• Daily food photography posts (golden hour lighting)
• Behind-the-scenes Stories (kitchen prep, chef interviews)
• Reels: Quick recipe tips, plating techniques
• User-generated content repost program
• Interactive polls and Q&As
• Hashtag campaign: #${restaurantName.replace(/\s/g, '')}Experience

🎥 TIKTOK CONTENT:
• "Day in the life" of chef
• Trending food challenges
• ${cuisine} cooking hacks
• Customer reaction videos
• Restaurant transformation videos
${specialDetails ? `• ${specialDetails}` : ''}

📘 FACEBOOK ENGAGEMENT:
• Weekly live cooking demonstrations
• Community recipe sharing
• Customer spotlight features
• Event announcements
• Local community involvement posts
• Special offer exclusives

🐦 TWITTER/X:
• Daily food facts about ${cuisine}
• Real-time responses to customers
• Local food scene engagement
• Partnership with food influencers

💡 VIRAL CAMPAIGN IDEAS:
"Share Your ${restaurantName} Moment"
• Customers post photos with signature dish
• Tag 3 friends
• Best photo wins monthly dinner for 4
• Create branded AR filters

📱 INFLUENCER PARTNERSHIP:
• Identify 5-10 local food influencers
• Complimentary tasting experience
• Authentic review content
• Story takeovers
• Affiliate discount codes

📧 SOCIAL-FIRST EMAIL:
Subject: "📱 Let's Connect! Follow ${restaurantName} for Exclusive Perks"

Join our growing community of ${cuisine} food lovers!

Follow us for:
✓ Exclusive social-only discounts
✓ First look at new dishes
✓ Behind-the-scenes content
✓ Contests and giveaways
✓ Food inspiration

Plus: Followers get a surprise gift on their next visit!

[SOCIAL MEDIA LINKS]

🎨 CONTENT CALENDAR:
Week 1: Brand introduction & signature dishes
Week 2: Customer testimonials & UGC
Week 3: Chef spotlight & kitchen stories
Week 4: Contests & engagement push
Ongoing: Mix of promotional, educational, entertaining

📅 CAMPAIGN DURATION: 12 weeks intensive + ongoing
💰 SUCCESS METRICS:
• 500+ new followers across platforms
• 50% engagement rate increase
• 20% traffic from social media
• 100+ user-generated posts`
  }

  const generator = templates[promotionType] || templates.discount
  return generator()
}
