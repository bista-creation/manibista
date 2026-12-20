import Link from "next/link";
import { Faq } from "@/components/faq";
import {
  ArticleSection,
  ArticleSubhead,
  Callout,
  Checklist,
  DataTable,
  KeyTakeaways,
} from "../../blocks";
import { menuCostingFaqs } from "./data";

export function MenuCostingPartThree() {
  return (
    <>
      <ArticleSection
        id="software"
        number="11"
        title="Spreadsheet, POS, or both: keeping the workbook alive"
      >
        <p>
          The workbook does not need expensive software. It needs one reliable
          home for four kinds of data: supplier prices, recipe cards, menu
          prices, and sales mix. A single spreadsheet file with one tab for each
          is enough for a restaurant with one outlet, and it will teach you more
          about your menu than any dashboard you buy before the basics are in
          place.
        </p>

        <ArticleSubhead>What the POS already knows</ArticleSubhead>
        <p>
          A point-of-sale system is a sales-mix recorder before it is anything
          else. Its most valuable export for costing is not the daily revenue
          total but the units sold per menu item over a week or month, together
          with net sales, discounts, voids, and complimentary items. That export
          feeds the menu-engineering grid directly. If your POS can tag menu
          items with a code that matches the recipe sheet, reconciling the two
          becomes a monthly routine instead of an annual project.
        </p>

        <ArticleSubhead>What a spreadsheet should hold</ArticleSubhead>
        <DataTable
          caption="A workbook that runs a single-outlet menu"
          head={["Tab", "What goes in it", "How often it changes"]}
          rows={[
            ["Price list", "Item, supplier, pack size, purchase price, usable yield, usable cost per kg, date checked", "Every invoice change; reviewed monthly"],
            ["Sub-recipes", "Achar, pastes, spice blends, stocks: ingredients, batch yield, cost per gram or portion", "When the recipe changes"],
            ["Recipe cards", "One sheet per dish: ingredients and grams, batch yield, direct energy, accompaniments, portion cost", "When price or recipe changes"],
            ["Menu prices", "Dish, net price, VAT treatment, portion cost, food-cost %, contribution margin", "When prices change; reviewed monthly"],
            ["Sales mix", "Units sold per dish for the period, exported from the POS", "Weekly or monthly"],
            ["Menu engineering", "Popularity, margin, class, action, owner, review date", "Monthly or quarterly"],
            ["Variance and waste", "Theoretical usage, actual usage, gap in kg and NPR, waste log entries", "Weekly"],
          ]}
        />

        <ArticleSubhead>When inventory software earns its fee</ArticleSubhead>
        <p>
          Inventory software becomes worth considering when the restaurant has
          more than one outlet, more than a few hundred stock items, or when
          hand counts and variance reports take more than a few hours a week.
          Even then, the software inherits every weakness in the inputs. If cooks
          do not weigh portions, if recipes are not written down, or if the
          price list is stale, a sophisticated system will simply produce a
          precise-looking wrong answer faster. Fix the recipe cards first.
        </p>

        <Checklist
          items={[
            "Use one naming convention for dishes and ingredients across the POS, recipe cards, and price list.",
            "Keep every weight in grams and every price dated; never overwrite a price without recording the date.",
            "Store the workbook in one place the manager can access, with a dated backup copy.",
            "Export units sold, net sales, discounts, and voids from the POS at the end of every week.",
            "Link recipe costs to the price list by formula so a supplier price change flows through automatically.",
            "Review the workbook in the same weekly meeting as the roster and the purchasing list.",
          ]}
        />
      </ArticleSection>

      <ArticleSection
        id="team"
        number="12"
        title="Training the team on portion control"
      >
        <p>
          A costing workbook is a set of instructions that only works if the
          kitchen follows it. Portion control is a skill and a habit, not an
          accusation. The team should understand why the grams matter, see the
          tools that make the standard easy to hit, and know that consistency is
          checked fairly.
        </p>

        <ArticleSubhead>Make the standard easy to hit</ArticleSubhead>
        <p>
          Buy a set of digital scales and keep them on the station. Use ladles,
          scoops, and serving spoons of known volume for sauces, achar, and
          rice. Post the recipe card at the station in grams and portions, not
          as a paragraph of prose. For momo filling, a portion scoop of the
          right size is faster than a scale and nearly as accurate. When the
          tools make the standard portion the easiest action, the standard
          survives a busy Friday.
        </p>

        <ArticleSubhead>Train, taste, check</ArticleSubhead>
        <p>
          Before service, have the cook weigh one portion of each of the day&apos;s
          high-cost dishes against the card and taste a sample. Once a week, the
          manager or head chef spot-checks three plates at the pass and records
          the weights. At the end of the week, share the variance result with
          the team in rupees, not as blame: &quot;the chicken mince gap cost
          NPR 31,200 this month; here is where it came from; here is the one
          change we are making.&quot; Staff are far more likely to weigh
          portions when they can see what the number means.
        </p>

        <KeyTakeaways
          items={[
            "Give the team the tools: scales at the station, known scoops and ladles, printed cards in grams and portions.",
            "Explain the arithmetic once: what a 20 g over-portion costs per month, in rupees.",
            "Check weights at the pass weekly and record them; do not rely on memory or trust alone.",
            "Write batch sheets that convert a large recipe into an exact number of portions.",
            "Separate honest mistakes from neglect when you act on the variance report.",
            "One person should own the costing workbook, even if several people contribute data to it.",
          ]}
        />

        <Callout variant="tip" title="Batch sheets are portion control in disguise">
          <p>
            A cook making a 5 kg batch of filling cannot weigh every momo as it
            is folded. What the kitchen can control is the batch: exact
            ingredients into the bowl, an exact number of portions out of it, and
            a scoop of the right size. If the batch yields 80 portions and the
            kitchen sells 88, the gap shows up immediately on the batch sheet.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection
        id="rhythm"
        number="13"
        title="The weekly and monthly costing rhythm"
      >
        <p>
          Costing fails when it is treated as an annual audit. Prices move every
          month, the menu changes, and the team changes. The workbook stays
          useful when it is part of a short, repeating rhythm that fits inside
          ordinary management meetings.
        </p>

        <DataTable
          caption="A costing calendar for a single-outlet restaurant"
          head={["Frequency", "Task", "Output"]}
          rows={[
            ["Weekly", "Update supplier prices from invoices; run variance on the five highest-spend ingredients; review waste log; export POS sales mix", "Updated price list, one corrective action, waste report"],
            ["Monthly", "Re-cost every recipe; refresh the menu-engineering grid; review contribution margin per dish; count key stock", "Menu-engineering decisions, list of dishes to protect, re-engineer, promote, or replace"],
            ["Quarterly", "Review the price ladder and competitor set; test one price change; compare supplier quotes; update yields", "Revised menu prices and supplier plan"],
            ["Festival season", "Forecast demand mix; pre-cost limited menu items; check supply and storage; plan staff meals and rosters", "Festival menu with costs and margins verified"],
            ["Fiscal year turn", "Full menu redesign or pruned menu; review prime cost and target food-cost percentages against the profit-and-loss statement", "New menu with tested prices and target margins"],
          ]}
        />

        <ArticleSubhead>The one-page workbook checklist</ArticleSubhead>
        <p>
          If you take nothing else from this guide, build the following file and
          keep it current. It is the complete workbook in eleven lines.
        </p>

        <Checklist
          items={[
            "A dated price list with supplier, pack size, purchase price, and measured usable yield for every key ingredient.",
            "A sub-recipe card for every achar, paste, stock, and spice blend, costed per gram or per portion.",
            "A recipe card for every dish: grams, batch yield, direct energy, accompaniments, and portion cost.",
            "A menu price sheet showing net price, VAT treatment, portion cost, food-cost %, and contribution margin.",
            "A weekly POS sales-mix export reconciled to the dish codes on the recipe cards.",
            "A menu-engineering grid with each dish classified as star, ploughhorse, puzzle, or dog, and an action assigned.",
            "A weekly variance report for the five highest-spend ingredients.",
            "A waste, spoilage, staff meal, and void log with rupee values from the price list.",
            "A batch sheet for every large recipe converting the batch into an exact number of portions.",
            "A calendar for monthly re-costing, quarterly price review, and festival planning.",
            "One named owner for the workbook and a dated backup copy.",
          ]}
        />

        <Callout variant="example" title="What good looks like in one sentence">
          <p>
            When a supplier raises the price of chicken mince on Monday, the
            manager sees the momo portion cost update on the same spreadsheet,
            checks whether the dish still clears its target margin, and decides
            by Friday whether to adjust the portion, renegotiate, substitute, or
            reprice.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection
        id="faq"
        number="14"
        title="Frequently asked questions"
      >
        <Faq items={menuCostingFaqs} />
      </ArticleSection>

      <ArticleSection
        id="method"
        number="15"
        title="Method, assumptions, and further reading"
      >
        <p>
          This workbook is a practical costing method, not a legal, tax, or
          accounting opinion. All NPR prices and menu prices in the worked
          examples are illustrative as of December 2026 and are chosen to make
          the arithmetic easy to follow. They are not quotations from any
          supplier or restaurant. Replace them with your own invoices, measured
          yields, and sales data before making decisions.
        </p>

        <ArticleSubhead>Assumptions used in the worked examples</ArticleSubhead>
        <DataTable
          caption="Illustrative inputs behind the worked examples"
          head={["Assumption", "Value used", "Note"]}
          rows={[
            ["Chicken mince", "NPR 600 per kg, 100% yield", "Replace with your supplier invoice"],
            ["Whole chicken", "NPR 430 per kg, 64% usable yield", "Measure your own trimming yield"],
            ["Momo net menu price", "NPR 280 excluding VAT", "Net revenue before tax"],
            ["Momo portion cost", "NPR 100.93 per 10 pieces", "Ingredients, energy, achar"],
            ["VAT rate", "13%", "Nepal standard rate; confirm current law"],
            ["Weekly plates in the menu grid", "800 across four dishes", "Illustrative sales mix"],
            ["Labour share of prime cost", "19% of net sales", "Illustrative; differs by format and city"],
          ]}
        />

        <p>
          The yield table is a starting point, not a standard. Yields depend on
          the supplier, the size of the raw item, the skill of the prep cook, and
          the season. Measure the items that carry the most cost in your own
          kitchen and update the numbers when anything changes.
        </p>

        <ArticleSubhead>Where to go next</ArticleSubhead>
        <p>
          Use the three companion guides as the next layer around this workbook:{" "}
          <Link
            href="/blog/restaurant-startup-cost-in-nepal"
            className="article-inline-link"
          >
            Restaurant Startup Cost in Nepal
          </Link>{" "}
          puts these costs inside the full investment model,{" "}
          <Link
            href="/blog/restaurant-licence-fees-in-nepal"
            className="article-inline-link"
          >
            Restaurant Licence Fees in Nepal
          </Link>{" "}
          covers the compliance stack, and{" "}
          <Link
            href="/blog/how-to-open-a-successful-restaurant-in-nepal"
            className="article-inline-link"
          >
            How to Open a Successful Restaurant in Nepal
          </Link>{" "}
          places the menu inside the full operating sequence from feasibility to
          the first ninety days.
        </p>
        <p>
          For tax treatment, VAT display, service-charge distribution, and
          accounting entries, speak to a registered accountant or the Inland
          Revenue Department. For anything that touches your own prices, the
          authoritative source is your own invoice file, your own recipe cards,
          and your own POS sales mix.
        </p>

        <Callout variant="note" title="How to use this guide">
          <p>
            Pick one dish that matters — your highest-volume protein dish is a
            good place to start. Build its price list line, its recipe card, and
            its portion cost this week. Then do the second one. Within a month
            you will have the real cost of the dishes that pay most of the bills,
            and the menu-engineering grid will be a summary of numbers you
            already trust.
          </p>
        </Callout>
      </ArticleSection>
    </>
  );
}
