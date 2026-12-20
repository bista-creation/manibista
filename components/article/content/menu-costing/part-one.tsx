import Link from "next/link";
import {
  ArticleSection,
  ArticleSubhead,
  Callout,
  Checklist,
  DataTable,
  FinanceGrid,
  KeyTakeaways,
  PullQuote,
} from "../../blocks";

export function MenuCostingPartOne() {
  return (
    <>
      <div className="article-intro">
        <p>
          A menu is a price list, a prep plan, and a profit statement printed on
          one page. Most restaurants in Nepal write the first part carefully and
          leave the other two to habit. The result is familiar: dishes that sell
          well but earn almost nothing, a busy dining room that does not cover
          its rent, and a kitchen that cannot explain why the month-end food
          bill is higher than the sales figures suggest.
        </p>
        <p>
          This workbook is the missing arithmetic. It takes one plate of chicken
          momo and follows it from the supplier invoice to the guest&apos;s bill,
          then repeats the exercise across a whole menu so you can see which
          dishes pay the rent. Every step is a fill-in box: a price list, a yield
          table, a recipe card, a portion cost, and a menu-engineering grid.
        </p>
        <p>
          The worked examples use illustrative NPR prices for December 2026. They
          are realistic enough to follow the method, but your invoices will
          differ. Replace every number with your own before acting on a
          conclusion. The companion guides cover the wider project:{" "}
          <Link
            href="/blog/restaurant-startup-cost-in-nepal"
            className="article-inline-link"
          >
            Restaurant Startup Cost in Nepal
          </Link>{" "}
          builds the investment model, and{" "}
          <Link
            href="/blog/restaurant-licence-fees-in-nepal"
            className="article-inline-link"
          >
            Restaurant Licence Fees in Nepal
          </Link>{" "}
          covers the compliance file.
        </p>
      </div>

      <KeyTakeaways
        items={[
          "Cost the plate from the purchase unit, not the recipe unit. Divide every purchase price by the usable yield before it touches a recipe.",
          "A recipe card is a specification: grams, yield, batch size, and method. If the team cannot weigh it, you cannot cost it.",
          "Food-cost percentage tells you about portion discipline. Contribution margin tells you which dishes pay the rent. Use both.",
          "Menu engineering needs two numbers per dish, popularity and contribution margin, and it turns a menu into four groups: stars, ploughhorses, puzzles, and dogs.",
          "Calculate food cost on net revenue excluding VAT. A 13% VAT line can turn a 36% food cost into a 41% one if you use the wrong denominator.",
          "Variance, not guesswork, finds the leaks. Theoretical usage is recipe usage multiplied by plates sold; the gap to actual purchases is your over-portioning, spoilage, or loss.",
          "Re-cost monthly, act on any protein movement above 8% to 10%, and review the full menu grid quarterly.",
        ]}
      />

      <ArticleSection
        id="short-version"
        number="01"
        title="The short version: how a menu is costed"
      >
        <p>
          Every menu price rests on a chain of six conversions. A supplier sells
          you a purchase unit, say a kilogram of whole chicken, a sack of flour,
          or a crate of tomatoes. The kitchen turns that into a usable item
          after trimming, peeling, boning, or draining. A standard recipe draws a
          weighed quantity from the usable item. That quantity has a cost. The
          recipe yields a known number of portions. The portion receives a menu
          price. Sales mix tells you how often each portion actually leaves the
          kitchen.
        </p>
        <p>
          Break any link and the price is a guess. Most costing failures happen
          at the first link, between the purchase unit and the usable item, and
          at the last link, between the menu price and the actual sales mix. The
          work in between is arithmetic that a spreadsheet can handle once the
          kitchen has weighed its recipes.
        </p>

        <DataTable
          caption="The seven numbers a menu needs, and how they are calculated"
          head={["Number", "Formula", "Worked example"]}
          rows={[
            [
              "Usable cost per kg",
              "Purchase price per kg ÷ usable yield",
              "Whole chicken NPR 430 ÷ 0.64 = NPR 671.88 per usable kg",
            ],
            [
              "Ingredient cost",
              "Usable cost per kg × grams used ÷ 1,000",
              "180 g chicken × NPR 671.88 ÷ 1,000 = NPR 120.94",
            ],
            [
              "Recipe cost",
              "Sum of all ingredient costs in the recipe",
              "Momo filling and wrapper subtotal = NPR 86.43",
            ],
            [
              "Portion (plate) cost",
              "Recipe cost ÷ portions yielded + direct energy + accompaniments",
              "NPR 86.43 + NPR 5.50 gas + NPR 9.00 achar = NPR 100.93",
            ],
            [
              "Food-cost %",
              "Portion cost ÷ net menu price × 100",
              "NPR 100.93 ÷ NPR 280 = 36.0%",
            ],
            [
              "Contribution margin",
              "Net menu price − portion cost",
              "NPR 280 − NPR 100.93 = NPR 179.07",
            ],
            [
              "Prime cost %",
              "(Food cost + labour cost) ÷ net sales × 100",
              "(NPR 630,000 + NPR 342,000) ÷ NPR 1,800,000 = 54.0%",
            ],
          ]}
        />

        <Callout variant="tip" title="One unit for everything">
          <p>
            Choose grams as the kitchen&apos;s only weight unit and NPR to two
            decimals as the only currency unit. Most costing errors in small
            kitchens come from mixing kilograms, grams, and &quot;bunches&quot; in
            the same column, not from complicated food.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection
        id="why"
        number="02"
        title="Why menu costing makes or breaks a Nepali restaurant"
      >
        <p>
          A restaurant in Nepal typically runs on thin margins and lumpy demand.
          Rent is fixed, wages are monthly, electricity and gas are rising, and
          the guest compares your price against the café two doors away. In that
          environment a small error in portioning or yield does not stay small.
          It compounds across hundreds of plates.
        </p>

        <ArticleSubhead>The over-portion that costs a salary</ArticleSubhead>
        <p>
          Suppose a chicken momo recipe calls for 120 g of filling per order of
          ten pieces. A busy kitchen serves 150 orders a day. If cooks eyeball
          the filling and average 140 g instead, that is an extra 20 g per order.
          Chicken mince costs NPR 600 per kilogram, so the extra is NPR 12 per
          order. Across 150 orders and a 26-day month, the over-portion costs
          NPR 46,800 a month. That is a salary, lost without a single complaint
          from a guest.
        </p>
        <p>
          The opposite error is just as expensive. A kitchen that under-portions
          to protect cost loses return guests, reviews, and the reputation a
          small restaurant cannot replace with advertising. Costing exists to
          make the portion consistent in both directions.
        </p>

        <ArticleSubhead>Profitable-looking dishes that lose money</ArticleSubhead>
        <p>
          A plate of chicken chowmein at NPR 220 feels like easy money because
          noodles are cheap. But if the wok portion carries 110 g of chicken,
          a share of oil, gas, vegetables, and sauce, the portion cost can reach
          NPR 124. The contribution margin is NPR 96. A plate of dal bhat thali
          at NPR 370 with a portion cost of NPR 180 earns NPR 190, nearly double,
          and its ingredients are easier to hold and predict. Without costing,
          the loudest seller on the menu can be the weakest earner.
        </p>

        <FinanceGrid
          items={[
            {
              label: "Cost of 20 g over-portion per momo order",
              value: "NPR 12.00",
              note: "20 g × NPR 600 per kg",
            },
            {
              label: "Monthly cost at 150 orders × 26 days",
              value: "NPR 46,800",
              note: "A full-time salary",
            },
            {
              label: "Chowmein contribution margin",
              value: "NPR 96",
              note: "At NPR 220 net price and NPR 124 portion cost",
            },
            {
              label: "Dal bhat thali contribution margin",
              value: "NPR 190",
              note: "At NPR 370 net price and NPR 180 portion cost",
            },
          ]}
        />

        <PullQuote
          quote="A menu is a budget with a menu design attached. Every price on the page is a claim about what the restaurant can afford."
          attribution="Chef Mani Bista"
        />
      </ArticleSection>

      <ArticleSection
        id="yield"
        number="03"
        title="Purchase units, edible yield, and usable cost"
      >
        <p>
          Suppliers sell purchase units: a whole chicken, a bone-in mutton
          shoulder, a crate of tomatoes, a sack of flour, a jug of oil. Recipes
          use usable quantities: boneless meat, sliced onion, chopped tomato.
          The bridge between them is yield.
        </p>
        <p>
          Usable yield is the share of the purchase that survives trimming,
          peeling, boning, and draining and can actually go into the recipe. A
          whole chicken yielding 768 g usably from 1.2 kg has a yield of 64%.
          The usable cost is the purchase price divided by the yield:
          NPR 430 ÷ 0.64 = NPR 671.88 per kilogram. The recipe then uses the
          usable cost, never the shelf price.
        </p>

        <DataTable
          caption="Common yields to start with — measure your own before relying on them"
          head={["Item", "Purchase state", "Usable state", "Starting yield"]}
          rows={[
            ["Chicken (whole)", "Whole, with bones and skin", "Usable meat and bones for stock", "64%"],
            ["Mutton (shoulder)", "Bone-in", "Bone-in curry pieces; stock from bones", "70%"],
            ["Fish (whole)", "Whole, gutted", "Fillet or steak", "55%"],
            ["Onion", "Dry, whole", "Peeled and trimmed", "92%"],
            ["Cabbage", "Whole head", "Core removed, shredded", "85%"],
            ["Ginger", "Fresh root", "Peeled, grated", "90%"],
            ["Garlic", "Dry bulbs", "Peeled cloves", "90%"],
            ["Spring onion", "Whole bunch", "Trimmed usable stalk and leaf", "80%"],
            ["Tomato", "Firm, whole", "Trimmed and chopped", "94%"],
            ["Potato", "Whole", "Peeled", "85%"],
          ]}
        />

        <ArticleSubhead>Measuring yield in one week</ArticleSubhead>
        <p>
          You do not need a laboratory. Choose the ten items that consume the
          most of your food spend. For each one, have the prep cook weigh the
          purchase and weigh the usable result for a full week and write both
          numbers on a clipboard sheet. Divide usable weight by purchased weight.
          Update the yield column in the price list. Repeat for any new item or
          supplier change.
        </p>
        <Checklist
          items={[
            "Weigh the purchase unit as received, including any liquid or packing excluded by the invoice.",
            "Weigh the usable item after trimming, peeling, boning, and draining.",
            "Record the date, supplier, and invoice price next to the yield.",
            "Calculate usable cost: purchase price per kg ÷ yield.",
            "Recalculate any recipe that uses the item and note the change in portion cost.",
            "Repeat whenever the supplier, pack size, or season changes the raw item.",
          ]}
        />

        <Callout
          variant="warning"
          title="The shelf price is not the ingredient cost"
        >
          <p>
            Costing recipes at the shelf price understates the cost of whole
            proteins and vegetables by a wide margin. A plate costed on the
            NPR 430 shelf price of chicken looks 36% cheaper than the same plate
            costed on the NPR 671.88 usable price. Always divide by yield first.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection
        id="recipe-card"
        number="04"
        title="The recipe card: costing a dish line by line"
      >
        <p>
          A recipe card is a specification. It states the exact grams of every
          ingredient for a stated batch yield, the method, the portion size, and
          the date it was last verified. A card that says &quot;some chicken and
          spices&quot; is a suggestion, not a costable specification.
        </p>
        <p>
          The card is built in three steps: write the recipe for a whole batch
          and multiply each ingredient by its usable cost; sum the ingredients
          to get the batch cost; divide by the number of portions the batch
          yields, then add direct energy and any accompaniment served with the
          portion. For a dish made to order, the batch is one portion and the
          arithmetic is the same.
        </p>

        <ArticleSubhead>Worked card: chicken momo, 10 pieces, 1 portion</ArticleSubhead>
        <DataTable
          caption="Chicken momo portion card with illustrative December 2026 NPR prices"
          head={[
            "Ingredient",
            "Purchase price / kg",
            "Yield",
            "Usable cost / kg",
            "Qty",
            "Cost",
          ]}
          rows={[
            ["Chicken mince", "NPR 600.00", "100%", "NPR 600.00", "120 g", "NPR 72.00"],
            ["Onion", "NPR 60.00", "92%", "NPR 65.22", "30 g", "NPR 1.96"],
            ["Cabbage", "NPR 50.00", "85%", "NPR 58.82", "25 g", "NPR 1.47"],
            ["Ginger", "NPR 180.00", "90%", "NPR 200.00", "6 g", "NPR 1.20"],
            ["Garlic", "NPR 240.00", "90%", "NPR 266.67", "6 g", "NPR 1.60"],
            ["Spring onion", "NPR 90.00", "80%", "NPR 112.50", "8 g", "NPR 0.90"],
            ["Cooking oil", "NPR 220.00", "100%", "NPR 220.00", "5 g", "NPR 1.10"],
            ["Spice blend (house)", "NPR 480.00", "100%", "NPR 480.00", "4 g", "NPR 1.92"],
            ["Wrapper flour", "NPR 95.00", "100%", "NPR 95.00", "45 g", "NPR 4.28"],
            ["Ingredient subtotal", "—", "—", "—", "—", "NPR 86.43"],
            ["Direct energy (steamer gas)", "—", "—", "—", "share", "NPR 5.50"],
            ["Achar, one 40 g portion", "—", "—", "—", "1", "NPR 9.00"],
            ["Portion cost", "—", "—", "—", "10 pcs", "NPR 100.93"],
          ]}
        />

        <p>
          At a net menu price of NPR 280 the food cost is NPR 100.93 ÷ NPR 280 =
          36.0%, and the contribution margin is NPR 179.07 per order. If the
          menu shows NPR 280 inclusive of 13% VAT, net revenue is NPR 247.79 and
          the food cost is 40.7%. Both statements are true; the second is the one
          that matters for profitability.
        </p>

        <Callout variant="note" title="What belongs in a portion cost">
          <p>
            Put in everything that is consumed specifically by that portion:
            ingredients, a measured share of direct cooking energy (steamer,
            burner, fryer), and accompaniments such as achar, chutney, bread, or
            a complimentary side. Keep rent, salaries, and marketing out of it —
            those belong in prime cost and the profit-and-loss statement.
          </p>
        </Callout>

        <ArticleSubhead>Keep the card honest</ArticleSubhead>
        <p>
          Date every card. When the supplier price moves, update the price list
          and let the spreadsheet recalculate the affected cards. When the chef
          changes the recipe, the card changes the same day. A card that is six
          months old is a historical document, not a costing tool.
        </p>
      </ArticleSection>

      <ArticleSection
        id="batch"
        number="05"
        title="Batch cooking, shared prep, and the spice problem"
      >
        <p>
          Most kitchens do not cook one portion at a time. They make a 5 kg
          batch of momo filling, a litre of achar, a jar of ginger-garlic paste,
          and a house spice blend. Each of those is a sub-recipe, and each should
          have its own mini card so the cost can flow into every dish that uses
          it.
        </p>

        <ArticleSubhead>Sub-recipes: achar as an example</ArticleSubhead>
        <p>
          A tomato achar batch uses 1 kg tomatoes, 150 g onion, 40 g garlic,
          30 g ginger, 20 g dried chilli, 60 g oil, and a small measure of
          spices and acid. Costed from the price list, the batch comes to roughly
          NPR 265 and yields about 30 portions of 40 g. Divide NPR 265 by 30 and
          each portion costs NPR 8.83. Round the working figure to NPR 9.00 to
          allow for small handling losses, and carry that number into every momo,
          thali, and sekuwa plate that receives a spoon of achar.
        </p>

        <DataTable
          caption="Sub-recipe costing worksheet"
          head={["Sub-recipe", "Batch yield", "Batch cost", "Cost per unit", "Used by"]}
          rows={[
            ["Tomato achar", "30 × 40 g portions", "NPR 265.00", "NPR 8.83 / portion", "Momo, thali, sekuwa"],
            ["Ginger-garlic paste", "1,000 g", "NPR 430.00", "NPR 0.43 / g", "Curries, marinades, momo filling"],
            ["House momo spice", "500 g", "NPR 240.00", "NPR 0.48 / g", "Momo filling, chutneys"],
            ["Momo filling batch", "80 portions", "See recipe sheet", "Portion cost from batch", "Momo service"],
            ["Frying oil cycle", "One fryer fill", "NPR 1,250.00", "Cost per batch fried", "Chowmein, fried snacks"],
          ]}
        />

        <ArticleSubhead>The spice problem</ArticleSubhead>
        <p>
          Spices are the most commonly guessed cost in Nepali kitchens because
          they are bought in small packets, used by eye, and never weighed. The
          fix is unglamorous: weigh the components of each house blend once, cost
          the batch from the packet prices, and express the result as cost per
          gram. A 4 g portion of a blend at NPR 480 a kilogram is NPR 1.92 —
          small, but across 3,000 momo orders a month it is NPR 5,760, and the
          blend is also used in five other dishes.
        </p>

        <ArticleSubhead>Oil and energy</ArticleSubhead>
        <p>
          For deep-fried items, record how many batches a fryer fill lasts and
          what one fill costs. Divide the fill cost by the number of batches to
          get a cost per batch, then divide by portions in the batch. Where oil
          is absorbed by the food, a simple allowance of about 3% of the item
          weight is a reasonable starting point. For gas, estimate a burner-hour
          rate from your monthly cylinder or line bill and the kitchen&apos;s
          operating hours, then allocate minutes per dish. It will not be exact,
          but it beats treating energy as free.
        </p>

        <Checklist
          items={[
            "Give every sub-recipe its own card: ingredient grams, batch yield, cost per gram or per portion.",
            "Link the sub-recipe cost into the dishes that use it; never retype a stale number.",
            "Weigh house spice blends once and record cost per gram on the price list.",
            "Record fryer oil cost per batch and oil absorption allowance for fried items.",
            "Estimate gas or electricity per burner-hour and allocate a measured share to each dish.",
            "Re-verify batch yields when the recipe or the supplier pack changes.",
          ]}
        />
      </ArticleSection>
    </>
  );
}
