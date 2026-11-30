# Urban Finds — React & Next.js Gift Builder

A modern, premium React and Next.js application for **Urban Finds** featuring the bespoke **"Build Your Own Gift Box"** experience integrated seamlessly into the **Seasonal Packages** section.

## 🌟 Tech Stack
- **Framework**: Next.js 16 (App Router with Turbopack)
- **Language**: TypeScript & React 19
- **Styling**: Tailwind CSS v4 & custom design tokens
- **Typography**: Cormorant Garamond (editorial headings & script), Great Vibes (calligraphy), Inter (body)
- **Icons**: Lucide React
- **Animations**: Confetti celebrations via `canvas-confetti` & smooth CSS micro-interactions

---

## 🎁 Feature Walkthrough: Build Your Own Gift Box

1. **"I'm Shopping For..." Starting Point**
   - 8 recipient personas (*🎁 For Her*, *🎁 For Him*, *👶 For a Baby*, *❤️ For My Partner*, *👨‍👩‍👧 For Family*, *👩‍💼 For a Colleague*, *🏢 Corporate Gifts*, *🎉 For a Friend*, or *Browse for Anyone*).
   - Filters product catalog recommendations automatically.

2. **Step 1: Set Your Budget**
   - Options: Under 500 ETB, 500–1,000 ETB, 1,000–2,000 ETB, 2,000–5,000 ETB, or Custom Budget.
   - **Live Progress Bar Widget**: Displays **Budget Total**, **Amount Selected**, and **Budget Remaining** with smooth gradient filling from green to warm burnt orange.

3. **Step 2: Choose a Theme (Optional)**
   - 11 occasions (*Birthday*, *Thank You*, *Housewarming*, *New Baby*, *Wedding*, *Anniversary*, *Graduation*, *Get Well Soon*, *Corporate Gifts*, *Holiday Gifts*, *Just Because*) or custom vibe with 1-click skip.

4. **Step 3: Build the Gift Box**
   - Handcrafted products from authentic Addis artisans (ceramics, handspun textiles, single-origin roasts, organic beeswax balm, leathercraft).
   - **Friendly Budget Exceeded Modal**: Alerts the user gently with 1-click options to increase budget or pick another product.
   - Category filter tabs, search bar, and "In Box" badges.

5. **Step 4: Review Your Gift Box**
   - Itemized list with maker branding, photo thumbnails, and unit prices.
   - `+` and `−` quantity steppers that recalculate budget in real-time.
   - "Continue Shopping" button.

6. **Step 5: Personalize Your Gift**
   - 4 Gift packaging styles (Classic Kraft, Luxury Forest Matte, Traditional Handwoven Palm Basket, Crisp White Linen).
   - 4 Greeting card options (Botanical Letterpress, Handmade Kraft, Gold Foil, No Card).
   - Real-time handwritten preview card as the user types their personal note.
   - 6 Ribbon color swatches (Forest Green, Burnt Orange, Satin Cream, Warm Gold, Deep Wine Red, Natural Jute).
   - Bole Studio pickup or Addis Ababa local delivery toggle.

7. **Step 6: Submit an Order Request**
   - Inquiry form with Name, Phone, Email, Preferred Delivery Date, and Special Requests.
   - CTA: `Request My Gift Box 🎁`.
   - Joyful confetti animation upon submission with unique inquiry reference code.

8. **Gift Inspiration Collections**
   - 8 Curated collections (*Gifts Under 500 ETB*, *Gifts Under 1,000 ETB*, *Self-Care Box*, *Coffee Lover's Box*, *Artisan Favorites*, *Ethiopian Handmade Collection*, *Best Sellers*, *Corporate Appreciation Box*).
   - 1-click "Build Box" / "Customize" pre-loader.

---

## 🚀 Running the Project

```bash
# 1. Enter project directory
cd urbanfinds-next

# 2. Install dependencies (if needed)
npm install

# 3. Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser:
- Home: [http://localhost:3000/](http://localhost:3000/)
- Seasonal Packages: [http://localhost:3000/packages](http://localhost:3000/packages)
- Custom Gift Builder: [http://localhost:3000/gift-builder](http://localhost:3000/gift-builder)
- Admin Inquiries: [http://localhost:3000/admin/requests](http://localhost:3000/admin/requests)
