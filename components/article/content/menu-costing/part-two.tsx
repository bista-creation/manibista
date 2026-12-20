import {
  ArticleSection,
  ArticleSubhead,
  Callout,
  Checklist,
  DataTable,
  FinanceGrid,
  PullQuote,
  StatGrid,
} from "../../blocks";

export function MenuCostingPartTwo() {
  return (
    <>
      <ArticleSection
        id="pricing"
        number="06"
        title="From portion cost to menu price: food-cost %, contribution margin, and prime cost"
      >
        <p>
          A portion cost is not a price. Turning one into the other requires two
          decisions: what share of the price the food should take, and how much
          cash each sale must leave behind to pay for everything else. The first
          is the food-cost percentage. The second is the contribution margin.
        </p>

        <ArticleSubhead>Two ways to reach a price</ArticleSubhead>
        <p>
          The target food-cost method divides the portion cost by a target
          percentage: price = portion cost ÷ target food-cost %. For the momo at
          NPR 100.93, a 35% target gives NPR 288.37, which a menu might show as
          NPR 290. A 32% target gives NPR 315.41. The contribution-margin method
          works from the other side: price = portion cost + the cash you want the
          dish to contribute. Adding NPR 180 to NPR 100.93 gives NPR 280.93,
          which rounds to NPR 280. Both methods arrive at the same price zone;
          the first is driven by a percentage target, the second by the bills the
          dish has to help pay.
        </p>

        <DataTable
          caption="Pricing a momo portion from its NPR 100.93 portion cost"
          head={["Method", "Calculation", "Result"]}
          rows={[
            ["Target 30% food cost", "100.93 ÷ 0.30", "NPR 336.43"],
            ["Target 32% food cost", "100.93 ÷ 0.32", "NPR 315.41"],
            ["Target 35% food cost", "100.93 ÷ 0.35", "NPR 288.37"],
            ["Contribution margin NPR 179.07", "100.93 + 179.07", "NPR 280.00"],
            ["VAT-inclusive display of NPR 280", "280 × 1.13", "NPR 316.40 guest bill"],
          ]}
        />

        <ArticleSubhead>Contribution margin is the number that pays rent</ArticleSubhead>
        <p>
          Contribution margin is the net menu price minus the portion cost. It is
          the rupees each sale contributes towards rent, wages, utilities,
          marketing, and profit. Percentages hide scale; margins do not. A dish
          with a 45% food cost and a NPR 300 contribution margin is worth more to
          the month than a dish with a 28% food cost and a NPR 90 margin, if it
          sells in similar numbers. One useful refinement is contribution per
          minute of kitchen labour: divide the dish&apos;s margin by the minutes
          of station time it consumes. A slow, fiddly dish with a modest margin
          often loses to a simple dish that turns the pass quickly.
        </p>

        <FinanceGrid
          items={[
            {
              label: "Chicken momo contribution margin",
              value: "NPR 179.07",
              note: "NPR 280 net price − NPR 100.93 portion cost",
            },
            {
              label: "Chowmein contribution margin",
              value: "NPR 96.00",
              note: "NPR 220 net price − NPR 124 portion cost",
            },
            {
              label: "Momos to match one chowmein",
              value: "0.54",
              note: "Chowmein CM ÷ momo CM — the momo is nearly twice as productive",
            },
          ]}
        />

        <ArticleSubhead>Prime cost puts food beside labour</ArticleSubhead>
        <p>
          Prime cost is food cost plus labour cost, divided by net sales. Many
          independent restaurants aim for 60% to 65% or lower, because rent,
          utilities, marketing, loan payments, and profit must come from what is
          left. The illustration below is deliberately simple; your accountant
          will order the lines differently, but the logic holds.
        </p>

        <DataTable
          caption="Illustrative monthly prime-cost statement"
          head={["Line", "Amount (NPR)", "% of net sales"]}
          rows={[
            ["Net food and beverage sales", "1,800,000", "100.0%"],
            ["Food cost", "630,000", "35.0%"],
            ["Labour cost (wages, benefits, service charge distributed)", "342,000", "19.0%"],
            ["Prime cost", "972,000", "54.0%"],
            ["Rent", "180,000", "10.0%"],
            ["Utilities and gas", "90,000", "5.0%"],
            ["Marketing and other operating", "144,000", "8.0%"],
            ["Remaining before depreciation, tax and drawings", "414,000", "23.0%"],
          ]}
        />

        <Callout variant="note" title="Prime cost is where menu decisions meet the rota">
          <p>
            A menu can look fine on food cost and still fail on prime cost. If a
            dish needs three minutes of a skilled cook&apos;s time, that labour
            is part of the cost of selling it. Watch food cost and prime cost in
            the same monthly meeting, not in separate reports.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection
        id="engineering"
        number="07"
        title="Menu engineering: stars, ploughhorses, puzzles, and dogs"
      >
        <p>
          Once every dish has a portion cost, the menu can be read as a
          portfolio. Menu engineering classifies each dish on two axes:
          popularity, meaning units sold compared with the menu average, and
          contribution margin compared with the menu&apos;s average margin per
          dish. The four resulting groups get four different actions.
        </p>
        <p>
          The worked grid below uses one week of sales for a small menu: 800
          plates across four dishes, so the popularity threshold is 800 ÷ 4 =
          200 plates. The average contribution margin per dish is (190 + 179.07
          + 265 + 96) ÷ 4 = NPR 182.52. A dish above the average for both axes is
          a star; above popularity only is a ploughhorse; above margin only is a
          puzzle; below both is a dog.
        </p>

        <DataTable
          caption="Weekly menu-engineering grid — 800 plates, popularity threshold 200, average dish CM NPR 182.52"
          head={[
            "Dish",
            "Net price",
            "Portion cost",
            "CM",
            "Units sold",
            "Mix",
            "Total CM",
            "Class",
          ]}
          rows={[
            ["Dal bhat thali", "NPR 370.00", "NPR 180.00", "NPR 190.00", "300", "37.5%", "NPR 57,000.00", "Star"],
            ["Chicken momo (10 pcs)", "NPR 280.00", "NPR 100.93", "NPR 179.07", "260", "32.5%", "NPR 46,558.20", "Ploughhorse"],
            ["Chicken biryani", "NPR 460.00", "NPR 195.00", "NPR 265.00", "80", "10.0%", "NPR 21,200.00", "Puzzle"],
            ["Chicken chowmein", "NPR 220.00", "NPR 124.00", "NPR 96.00", "160", "20.0%", "NPR 15,360.00", "Dog"],
            ["Total / average", "—", "—", "NPR 182.52 avg", "800", "100%", "NPR 140,118.20", "—"],
          ]}
        />

        <ArticleSubhead>What to do with each group</ArticleSubhead>
        <DataTable
          caption="Menu-engineering actions by class"
          head={["Class", "Criteria", "What it means", "Action"]}
          rows={[
            [
              "Star",
              "High popularity, high margin",
              "Guests love it and it pays the bills",
              "Protect it: consistent recipe, never run out, keep it visible at the top of the menu",
            ],
            [
              "Ploughhorse",
              "High popularity, low margin",
              "A guest favourite earning less than the average",
              "Re-engineer: review portion cost and supplier price, bundle with a high-margin side, adjust price carefully, or reduce waste",
            ],
            [
              "Puzzle",
              "Low popularity, high margin",
              "Earns well when ordered, but too few guests try it",
              "Promote: rename or describe it better, place it higher on the menu, train servers to suggest it, offer a tasting portion",
            ],
            [
              "Dog",
              "Low popularity, low margin",
              "Neither loved nor profitable",
              "Replace it: remove from the menu or reformulate into a dish that can become a puzzle or a star",
            ],
          ]}
        />

        <p>
          Notice that none of these labels is an insult to the cooking. A dog is
          a commercial verdict on one item at one price in one market, not on
          the chef. The momo ploughhorse is still the busiest item in the
          kitchen; the question is whether its chicken mince cost, portion, or
          price can move its margin towards the star group without breaking the
          habit that makes it popular. And the biryani puzzle shows why removing
          low-selling dishes automatically is a mistake: it earns more per plate
          than anything else on the menu.
        </p>

        <PullQuote
          quote="Do not ask which dish is best. Ask which dish is worth its place, and what the menu would look like without it."
          attribution="Menu-engineering principle"
        />
      </ArticleSection>

      <ArticleSection
        id="market"
        number="08"
        title="Willingness to pay: checking the price against the room"
      >
        <p>
          Costing gives a floor, not a ceiling. The market decides what a dish is
          worth to a guest on a given evening, on a given street. Treat the
          costing answer as the minimum price that keeps the dish viable, then
          check whether the room, the service, and the neighbourhood can support
          that number.
        </p>

        <ArticleSubhead>Build a small price ladder</ArticleSubhead>
        <p>
          List the comparable dishes from five or six nearby restaurants of
          similar ambition. Note what the guest actually receives: portion size,
          sides, bread, achar, garnish, service, air conditioning, view. Do not
          copy the lowest number on the street. A low-anchor dish can pull the
          perceived value of the whole menu down while attracting the guests who
          spend least.
        </p>
        <DataTable
          caption="Price-ladder worksheet for one dish category"
          head={["Position", "Role on the menu", "How to test it"]}
          rows={[
            ["Entry anchor", "Reassures the cautious guest", "Should still cover portion cost and a modest margin; never a loss leader without a plan"],
            ["Core range", "Two or three dishes most guests choose", "Costed to hit target food cost and contribution margin; these pay the rent"],
            ["Premium", "One or two dishes that signal the kitchen's ambition", "Can carry a higher food cost if the margin and the perception justify it"],
            ["Test price", "A deliberate experiment on one dish", "Change by a small step, hold for two to four weeks, compare units sold and total margin, then decide"],
          ]}
        />

        <ArticleSubhead>Test before you commit</ArticleSubhead>
        <p>
          If a momo at NPR 280 earns NPR 179 contribution per order and sells 260
          orders a week, it contributes NPR 46,558 a week. Raising the net price
          to NPR 300 would add NPR 20 per order, or NPR 5,200 a week if the same
          260 orders sold. It only takes a fall of about 26 orders a week (10%)
          to erase that gain. Run the test on paper first, then on the menu for a
          few weeks. The same arithmetic tells you how much a discount costs in
          lost contribution, and whether a &quot;10% off&quot; promotion is worth
          the traffic it brings.
        </p>

        <StatGrid
          items={[
            { value: "NPR 46,558", label: "Weekly momo contribution at NPR 280", note: "260 orders × NPR 179.07" },
            { value: "NPR 51,758", label: "Weekly momo contribution at NPR 300", note: "If 260 orders hold" },
            { value: "26 orders", label: "Break-even loss in weekly volume", note: "About 10% of momo orders" },
            { value: "NPR 20", label: "Contribution added per order", note: "The margin test, not the percentage" },
          ]}
        />

        <Callout variant="warning" title="Discounts come straight out of contribution">
          <p>
            A 10% discount on a NPR 280 momo removes NPR 28 from the margin, not
            from the food cost. That is 15.6% of the NPR 179.07 contribution
            gone. Discount only with a reason, an expiry date, and a measure of
            what it bought. Never let a discount stack on top of VAT or service
            charge confusion at the till.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection
        id="nepal"
        number="09"
        title="Costing for the Nepali menu: VAT, service charge, seasonality, and inflation"
      >
        <ArticleSubhead>VAT and service charge</ArticleSubhead>
        <p>
          Nepal&apos;s standard VAT rate is 13%. How a menu displays prices
          determines which number you use in the food-cost formula. If the menu
          price excludes VAT, the net price is the menu price. If the menu price
          includes VAT, divide it by 1.13 to get net revenue. For the momo at
          NPR 280 inclusive, net revenue is NPR 247.79, so a portion cost of
          NPR 100.93 is 40.7% of net sales — not 36.0%. The difference is not an
          accounting nicety; it is the difference between believing you have a
          healthy menu and discovering at month end that you do not.
        </p>
        <p>
          A service charge is a separate line from VAT. It is common in Nepal for
          a restaurant to add 10% service charge and 13% VAT to the menu price:
          a NPR 280 dish becomes NPR 308 with service charge, plus NPR 40.04 VAT,
          for a guest bill of NPR 348.04. Where the service charge is distributed
          to staff, it is part of labour cost, not revenue available to cover
          food cost. Confirm the treatment with your accountant before mixing it
          into the menu math.
        </p>

        <DataTable
          caption="Reading the same NPR 280 momo three ways"
          head={["How the menu is written", "Net revenue used for food cost %", "Food cost % on NPR 100.93 portion"]}
          rows={[
            ["NPR 280 + 13% VAT added at the bill", "NPR 280.00", "36.0%"],
            ["NPR 280 inclusive of 13% VAT", "NPR 247.79", "40.7%"],
            ["NPR 280 + 10% service charge + 13% VAT added", "NPR 280.00 (service charge is labour)", "36.0% of net sales; service charge enters prime cost"],
          ]}
        />

        <ArticleSubhead>Seasonality and the supply chain</ArticleSubhead>
        <p>
          Vegetable prices in Nepal move with season and weather. Tomatoes,
          onions, cauliflower, and green chillies can swing sharply between
          months, and the festive season changes both what guests order and what
          the market charges. Protein prices move faster and stay higher for
          longer because they are the largest line in most meat dishes. A menu
          costed once in a quiet month is out of date by the festival.
        </p>
        <Checklist
          items={[
            "Re-cost all recipes monthly from the latest supplier invoices.",
            "Recalculate immediately when a key protein or vegetable moves more than 8% to 10%.",
            "Record the purchase date on the price list; never leave a cost without a date.",
            "Review the full menu price structure quarterly and before the festival season.",
            "Hold a small buffer in the food-cost target for seasonal vegetables rather than reprinting the menu every week.",
            "Keep two or three substitute dishes ready for weeks when a key ingredient spikes.",
          ]}
        />

        <Callout variant="legal" title="Keep tax and costing in step">
          <p>
            VAT registration thresholds, rates, and invoicing rules are set by
            law. This workbook covers the costing arithmetic only. Confirm your
            VAT status, billing format, and service-charge treatment with the
            Inland Revenue Department or a registered accountant before changing
            how prices are displayed.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection
        id="waste"
        number="10"
        title="Wastage, spoilage, and the drift between paper and plate"
      >
        <p>
          Even a well-costed menu leaks. Portions drift, stock spoils, oil is
          changed early or late, staff meals go unrecorded, wrong orders are
          voided, and a cook adds &quot;a little extra&quot; on a busy night.
          The only way to see the leak is to compare what the recipes say should
          have been used with what was actually purchased or issued.
        </p>

        <ArticleSubhead>The variance report in one calculation</ArticleSubhead>
        <p>
          Theoretical usage is recipe quantity multiplied by plates sold. Take
          the momo: 150 orders a day, 26 days a month, 120 g of chicken mince per
          order. Expected usage is 150 × 26 × 0.120 kg = 468 kg. If the invoices
          show 520 kg purchased and stocked for the month, the gap is 52 kg —
          11.1% more than the recipes allow. At NPR 600 per kilogram that is
          NPR 31,200 a month. It might be over-portioning, waste, spoilage,
          unrecorded staff meals, or a yield error in the recipe. The variance
          tells you to look; the waste log tells you where.
        </p>

        <DataTable
          caption="Worked variance calculation for chicken mince"
          head={["Line", "Calculation", "Result"]}
          rows={[
            ["Plates sold", "150 orders × 26 days", "3,900 orders"],
            ["Recipe usage", "3,900 × 120 g", "468 kg expected"],
            ["Actual usage", "Opening stock + purchases − closing stock", "520 kg"],
            ["Variance", "520 kg − 468 kg", "52 kg (11.1% over)"],
            ["Cost of variance", "52 kg × NPR 600", "NPR 31,200 per month"],
          ]}
        />

        <ArticleSubhead>Keep a waste and spoilage log</ArticleSubhead>
        <p>
          A sheet on a clipboard or a note on the kitchen phone is enough. Every
          item thrown away or spoiled is recorded with the item, grams or units,
          reason, and the rupee value from the price list: spoiled stock,
          over-production, burnt or dropped plates, staff meals, complimentary
          items, and voids. Review the log weekly. A useful starting target is
          waste of about 1% to 3% of food cost; if it is consistently higher,
          look at ordering quantities, storage, and prep planning rather than
          blaming staff.
        </p>

        <Checklist
          items={[
            "Log every spoilage, over-production, dropped plate, staff meal, and complimentary item.",
            "Run a weekly variance report on the five highest-spend ingredients.",
            "Count stock of key proteins weekly; spot-check full stock monthly.",
            "Record voids and wrong orders separately from kitchen waste.",
            "Check that the yield in the price list still matches what the prep team actually gets.",
            "Review the waste log weekly and set one corrective action at a time.",
          ]}
        />
      </ArticleSection>
    </>
  );
}
