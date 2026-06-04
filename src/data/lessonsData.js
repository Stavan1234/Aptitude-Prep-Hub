//what

export const lessonsData = [
  {
    id: 'quant',
    title: 'Quantitative Aptitude',
    description: 'Master numerical problem-solving, arithmetic shortcuts, and speed calculations.',
    topics: [
      {
        id: 'time-work',
        title: 'Time & Work',
        concept: 'If a person $A$ can complete a work in $X$ days, then $A$\'s 1-day work is $\\frac{1}{X}$. Similarly, if $B$ completes it in $Y$ days, $B$\'s 1-day work is $\\frac{1}{Y}$. Together, their 1-day work is $(\\frac{1}{X} + \\frac{1}{Y})$. The time taken to complete the work together is the reciprocal of their combined 1-day work.',
        shortcut: 'LCM Method: Instead of dealing with fractions, assume Total Work is the $LCM$ of the days taken. Calculate daily work units (efficiency) for each person, add them, and divide Total Work by total daily units. For example, if $A$ takes $10$ days and $B$ takes $15$ days, $LCM = 30$ units (Total Work). $A$\'s efficiency = $3$ units/day. $B$\'s efficiency = $2$ units/day. Together = $5$ units/day. Time taken = $\\frac{30}{5} = 6$ days!',
        trap: 'Watch out for "Men & Boys" questions. "$4$ men $OR$ $6$ boys" means $4 \\text{ Men} = 6 \\text{ Boys}$ ($1 \\text{ Man} = 1.5 \\text{ Boys}$). "$4$ men $AND$ $6$ boys" means they work together, so you must add their capacities. Always convert the entire equation to a single variable (e.g., convert all men to boys or vice versa) before solving.',
        formulas: [
          { name: 'LCM Total Work', formula: '\\text{Work} = \\text{LCM}(D_A, D_B, \\dots)' },
          { name: 'Efficiency', formula: '\\text{Efficiency} = \\frac{\\text{Work}}{\\text{Days}}' },
          { name: 'Group Work Relation', formula: '\\frac{M_1 \\cdot D_1 \\cdot H_1}{W_1} = \\frac{M_2 \\cdot D_2 \\cdot H_2}{W_2}' }
        ],
        examples: [
          {
            q: 'A can do a job in $12$ days and B in $18$ days. They work together for $4$ days, and then A leaves. How many more days does B take to finish?',
            sol: '$LCM(12, 18) = 36$ units (Total Work). $A$\'s efficiency = $3$ units/day. $B$\'s efficiency = $2$ units/day. Combined efficiency = $5$ units/day. In $4$ days, they complete $5 \\cdot 4 = 20$ units. Remaining work = $36 - 20 = 16$ units. $B$ finishes it in $\\frac{16}{2} = 8$ days.',
            shortcutUsed: 'LCM Efficiency Method'
          }
        ]
      },
      {
        id: 'pipes-cisterns',
        title: 'Pipes & Cisterns',
        concept: 'Similar to Time & Work, but with negative work elements. An inlet pipe fills a tank (positive work $+$), while an outlet pipe or a leak empties the tank (negative work $-$).',
        shortcut: 'LCM Method for Leaks: If Inlet $A$ fills a tank in $10$ hours, and Leak $B$ empties the full tank in $15$ hours, set Tank Capacity = $LCM(10, 15) = 30$ units. Inlet $A$ efficiency = $+3$ units/hour. Leak $B$ efficiency = $-2$ units/hour. Combined efficiency = $+3 - 2 = +1$ unit/hour. Time to fill the tank with the leak open = $\\frac{30}{1} = 30$ hours.',
        trap: 'Check if the leak rate is given in volume per time (e.g., "empties $4$ liters/minute"). If so, solve using relative efficiency units first, then multiply by the actual volume rate at the very end to find total capacity.',
        formulas: [
          { name: 'Combined Rate', formula: '\\text{Net Rate} = \\sum E_{\\text{in}} - \\sum E_{\\text{out}}' },
          { name: 'Time to Empty', formula: '\\text{Time} = \\frac{\\text{Capacity}}{\\text{Leak Efficiency}}' }
        ],
        examples: [
          {
            q: 'Pipe A can fill a tank in $20$ minutes, and Pipe B can fill it in $30$ minutes. An outlet Pipe C can empty the full tank in $15$ minutes. If all three are opened together, how long does it take to fill the empty tank?',
            sol: '$LCM(20, 30, 15) = 60$ units (Capacity). $A$ efficiency = $+3$, $B$ efficiency = $+2$, $C$ efficiency = $-4$. Combined efficiency = $3 + 2 - 4 = +1$ unit/minute. Time to fill = $\\frac{60}{1} = 60$ minutes ($1$ hour).',
            shortcutUsed: 'LCM Sign Allocation'
          }
        ]
      },
      {
        id: 'speed-distance',
        title: 'Speed, Distance & Time',
        concept: '$Distance = Speed \\cdot Time$. Make sure units are consistent. If speed is in $\\text{km/h}$, time must be in hours and distance in $\\text{km}$. If speed is in $\\text{m/s}$, time must be in seconds and distance in meters.',
        shortcut: 'Unit Conversions: To convert $\\text{km/h}$ to $\\text{m/s}$, multiply by $\\frac{5}{18}$. To convert $\\text{m/s}$ to $\\text{km/h}$, multiply by $\\frac{18}{5}$.\nAverage Speed Trap: If a person travels equal distances at speed $A$ and speed $B$, the average speed is $NOT$ $\\frac{A+B}{2}$. It is the harmonic mean: $\\frac{2AB}{A+B}$.',
        trap: 'Relative Speed direction: If two objects move towards each other (opposite directions), add their speeds ($S_1 + S_2$). If they move in the same direction, subtract their speeds ($|S_1 - S_2|$). For trains: crossing a pole/person uses only the train\'s length as distance. Crossing a platform/bridge uses $(\\text{train length} + \\text{platform length})$ as distance.',
        formulas: [
          { name: 'Basic Formula', formula: 'd = s \\cdot t' },
          { name: 'Average Speed (Equal Distances)', formula: 's_{\\text{avg}} = \\frac{2 s_1 s_2}{s_1 + s_2}' },
          { name: 'Relative Speed (Same Dir)', formula: 's_{\\text{rel}} = |s_1 - s_2|' },
          { name: 'Relative Speed (Opposite Dir)', formula: 's_{\\text{rel}} = s_1 + s_2' }
        ],
        examples: [
          {
            q: 'A train $200\\text{m}$ long crosses a platform double its length in $30$ seconds. What is the speed of the train in $\\text{km/h}$?',
            sol: 'Train length = $200\\text{m}$. Platform length = $400\\text{m}$ (double). Total distance = $200 + 400 = 600\\text{m}$. Time = $30$ seconds. Speed = $\\frac{600}{30} = 20\\text{ m/s}$. Convert to $\\text{km/h}$: $20 \\cdot \\frac{18}{5} = 72\\text{ km/h}$.',
            shortcutUsed: 'Combined Distance & 18/5 Factor'
          }
        ]
      },
      {
        id: 'boats-streams',
        title: 'Boats & Streams',
        concept: 'When a boat moves in the direction of the stream, it is called Downstream (speeds add up). When it moves against the stream, it is Upstream (speeds subtract).',
        shortcut: 'Let boat speed in still water be $U$, and stream speed be $V$. Downstream ($D$) = $U + V$. Upstream ($U_p$) = $U - V$. Therefore: Boat Speed $U = \\frac{D + U_p}{2}$. Stream Speed $V = \\frac{D - U_p}{2}$. Remember these direct relations for fast calculations.',
        trap: 'Do not confuse boat speed in still water with downstream speed. Downstream speed is always greater than still water speed, and upstream speed is always lesser.',
        formulas: [
          { name: 'Downstream Speed', formula: 'D = U + V' },
          { name: 'Upstream Speed', formula: 'U_p = U - V' },
          { name: 'Boat Speed in Still Water', formula: 'U = \\frac{D + U_p}{2}' },
          { name: 'Current / Stream Speed', formula: 'V = \\frac{D - U_p}{2}' }
        ],
        examples: [
          {
            q: 'A man can row $24\\text{ km}$ downstream in $4\\text{ hours}$ and $16\\text{ km}$ upstream in $4\\text{ hours}$. Find the speed of the stream.',
            sol: 'Downstream Speed ($D$) = $\\frac{24}{4} = 6\\text{ km/h}$. Upstream Speed ($U_p$) = $\\frac{16}{4} = 4\\text{ km/h}$. Stream Speed $V = \\frac{D - U_p}{2} = \\frac{6 - 4}{2} = 1\\text{ km/h}$.',
            shortcutUsed: 'U & V Speed Formula'
          }
        ]
      },
      {
        id: 'percentages',
        title: 'Percentages & Successive Changes',
        concept: 'Percentage means "per $100$". To increase a quantity by $X\\%$, multiply it by $(1 + \\frac{X}{100})$. To decrease, multiply by $(1 - \\frac{X}{100})$.',
        shortcut: 'Successive $\\%$ Changes: If a value is changed by $A\\%$ and then by $B\\%$, the net percentage change is: $A + B + \\frac{AB}{100}$. (Use negative values for discounts/decreases). For example, a markup of $40\\%$ followed by a $20\\%$ discount gives: $40 + (-20) + \\frac{40 \\cdot (-20)}{100} = 20 - 8 = 12\\%$ net profit.',
        trap: 'A markup followed by a discount of the same percentage $ALWAYS$ results in a net loss. $X\\%$ markup and $X\\%$ discount results in a net loss of $(\\frac{X^2}{100})\\%$. Example: $20\\%$ up and $20\\%$ down = $4\\%$ loss.',
        formulas: [
          { name: 'Successive Change', formula: '\\text{Net Change \\%} = A + B + \\frac{A \\cdot B}{100}' },
          { name: 'Symmetric Markup/Discount', formula: '\\text{Net Loss \\%} = \\left(\\frac{X}{10}\\right)^2' }
        ],
        examples: [
          {
            q: 'A shopkeeper marks up his goods by $30\\%$ and then offers a $10\\%$ discount. Find his net profit percentage.',
            sol: 'Use successive formula: $A = +30, B = -10$. Net $\\% = 30 - 10 + \\frac{30 \\cdot (-10)}{100} = 20 - 3 = 17\\%$ profit.',
            shortcutUsed: 'Successive Percentage Formula'
          }
        ]
      },
      {
        id: 'alligations',
        title: 'Mixtures & Alligations',
        concept: 'Alligation is a rule that enables us to find the ratio in which two ingredients of different prices/concentrations must be mixed to produce a mixture of a desired mean price/concentration.',
        shortcut: 'Alligation Cross-Method:\n1. Write Cheaper value ($C$) on top left.\n2. Write Dearer value ($D$) on top right.\n3. Write Mean value ($M$) in the center.\n4. Subtract diagonally: Bottom Left = $(D - M)$, Bottom Right = $(M - C)$.\n5. Ratio of Cheaper to Dearer = $(D - M) : (M - C)$.',
        trap: 'All values ($C$, $D$, and $M$) must represent the same quantity type. You cannot mix the Cost Price of ingredients with the Selling Price of the mixture. Always convert the mixture\'s Selling Price to its Cost Price first using the profit/loss percentage before applying Alligation.',
        formulas: [
          { name: 'Alligation Ratio', formula: '\\frac{\\text{Quantity of Cheaper}}{\\text{Quantity of Dearer}} = \\frac{D - M}{M - C}' },
          { name: 'Cost Price Conversion', formula: '\\text{CP} = \\frac{\\text{SP} \\cdot 100}{100 + \\text{Profit \\%}}' }
        ],
        examples: [
          {
            q: 'In what ratio must rice worth ₹$60$ per kg be mixed with rice worth ₹$85$ per kg so that the mixture is worth ₹$75$ per kg?',
            sol: 'Cheaper $C = 60$. Dearer $D = 85$. Mean $M = 75$. Diagonals: $(D - M) = 85 - 75 = 10$. $(M - C) = 75 - 60 = 15$. Ratio = $10 : 15 = 2 : 3$.',
            shortcutUsed: 'Diagonal Alligation Cross-Subtraction'
          }
        ]
      },
      {
        id: 'simple-interest',
        title: 'Simple Interest',
        concept: 'Simple Interest ($SI$) is calculated only on the initial principal amount over a given time period. Formula: $SI = \\frac{P \\cdot R \\cdot T}{100}$. Accumulated Amount $A = P + SI$.',
        shortcut: 'Direct Interest Multiplier: Instead of using the formula, calculate the net rate $R \\cdot T \\%$. For example, $8\\%$ p.a. for $3$ years is a net interest of $24\\%$ of the principal. Amount = $1.24 \\cdot P$.',
        trap: 'Ensure time is in years. If time is given in months, divide by $12$. If in days, divide by $365$.',
        formulas: [
          { name: 'Simple Interest', formula: '\\text{SI} = \\frac{P \\cdot R \\cdot T}{100}' },
          { name: 'Total Amount', formula: 'A = P \\cdot \\left(1 + \\frac{R \\cdot T}{100}\\right)' }
        ],
        examples: [
          {
            q: 'Find the total amount to be paid on ₹$12690$ at the rate of $6\\%$ per annum for $3$ years simple interest.',
            sol: 'Net rate = $6 \\cdot 3 = 18\\%$. Simple Interest = $12690 \\cdot 0.18 = 2284.20$. Total amount = $12690 + 2284.20 = 14974.20$.',
            shortcutUsed: 'Net rate multiplier'
          }
        ]
      },
      {
        id: 'compound-interest',
        title: 'Compound Interest',
        concept: 'Compound Interest ($CI$) is interest calculated on the principal plus accumulated interest. The formula for accumulated amount is: $A = P \\cdot (1 + \\frac{R}{100})^T$. $CI = A - P$.',
        shortcut: 'CI vs SI for 2 Years: The difference between CI and SI for a 2-year period is given by a direct shortcut formula: $CI - SI = P \\cdot (\\frac{R}{100})^2$. This saves solving the binomial expansions for compound amount.',
        trap: 'Watch for the compounding frequency. If compounded semi-annually, halve the rate ($R/2$) and double the time period ($2T$).',
        formulas: [
          { name: 'Compound Amount', formula: 'A = P \\cdot \\left(1 + \\frac{R}{100}\\right)^T' },
          { name: 'CI - SI Difference (2 yr)', formula: '\\text{Diff} = P \\cdot \\left(\\frac{R}{100}\\right)^2' }
        ],
        examples: [
          {
            q: 'The difference between compound interest and simple interest for $2$ years at $10\\%$ per annum is ₹$150$. Find the principal.',
            sol: 'Use the 2-year shortcut: $150 = P \\cdot (0.1)^2 \\implies 150 = P \\cdot 0.01 \\implies P = \\frac{150}{0.01} = 15000$.',
            shortcutUsed: '2-Year Difference Shortcut'
          }
        ]
      },
      {
        id: 'number-system',
        title: 'Number System',
        concept: 'Covers divisibility rules, prime factors, and modular arithmetic rules. Important components include cycles of unit digits and counting trailing zeros in factorials.',
        shortcut: 'Trailing Zeros in $N!$: Find the total powers of $5$ in $N!$ by dividing by successive powers of $5$: $\\lfloor \\frac{N}{5} \\rfloor + \\lfloor \\frac{N}{25} \\rfloor + \\lfloor \\frac{N}{125} \\rfloor \\dots$\nUnit Digit Cycle: Base digits repeat their units digit in cycles of $4$ (e.g., $7^1=7$, $7^2=9$, $7^3=3$, $7^4=1$). Shift power modulo $4$ to find units digit.',
        trap: 'Century Leap Years: A year ending in $00$ is a leap year *only* if divisible by $400$ (e.g., $1900$ is not a leap year, but $2000$ is).',
        formulas: [
          { name: 'Trailing Zeros', formula: '\\text{Zeros} = \\sum_{k=1}^{\\infty} \\lfloor \\frac{N}{5^k} \\rfloor' },
          { name: 'Divisibility of 11', formula: '\\sum T_{\\text{odd}} - \\sum T_{\\text{even}} = 0 \\lor 11k' }
        ],
        examples: [
          {
            q: 'What is the unit digit of $7^{95}$?',
            sol: 'Cycle of $7$ is $4$. Remainder of $95 \\div 4 = 3$. Hence, the unit digit is the same as $7^3 = 343 \\implies 3$.',
            shortcutUsed: 'Unit Digit Cyclicity'
          }
        ]
      },
      {
        id: 'ratio-proportion',
        title: 'Ratio & Proportion',
        concept: 'Ratios compare quantities. A proportion states that two ratios are equal: $\\frac{A}{B} = \\frac{C}{D}$. Mean proportion between $X$ and $Y$ is $\\sqrt{XY}$.',
        shortcut: 'Salary Raise Shortcut: If ratio of $A:B$ is $3:5$ and both increase by $K$, cross multiply the new ratios to solve for the multipliers rather than doing long variable fractions.',
        trap: 'Ensure quantities are in the same units before forming ratios.',
        formulas: [
          { name: 'Mean Proportion', formula: '\\text{MP} = \\sqrt{a \\cdot b}' },
          { name: 'Proportion Equality', formula: 'a \\cdot d = b \\cdot c' }
        ],
        examples: [
          {
            q: 'Find the mean proportion of $45$ and $405$.',
            sol: 'Mean Proportion = $\\sqrt{45 \\cdot 405} = \\sqrt{45 \\cdot 45 \\cdot 9} = 45 \\cdot 3 = 135$.',
            shortcutUsed: 'Factor extraction square root'
          }
        ]
      },
      {
        id: 'age-problems',
        title: 'Age Problems',
        concept: 'Age problems are algebraic applications representing linear timelines. Ratios change as years advance.',
        shortcut: 'Age Difference Constant: The difference in age between two people remains constant over time. If $A$ is $5$ years older than $B$ today, $A$ will still be $5$ years older $10$ years from now.',
        trap: 'Do not forget to add or subtract years to *all* individuals when shifting timelines (e.g., "5 years ago, sum of ages was..." means subtract $5$ from *both* ages).',
        formulas: [
          { name: 'Timeline Translation', formula: '\\text{Age}_{\\text{future}} = \\text{Age}_{\\text{now}} + Y' }
        ],
        examples: [
          {
            q: 'The average age of a man and his son is $48$ years. The ratio of their ages is $11:5$. What will be their age ratio after $6$ years?',
            sol: 'Sum of ages = $48 \\cdot 2 = 96$ years. $11x + 5x = 96 \\implies 16x = 96 \\implies x = 6$. Present ages: Man = $66$, Son = $30$. Ages after $6$ years: Man = $72$, Son = $36$. New ratio = $72:36 = 2:1$.',
            shortcutUsed: 'Sum average conversion'
          }
        ]
      },
      {
        id: 'permutations',
        title: 'Permutations & Combinations',
        concept: 'Permutation ($^nP_r$) is arrangement where order matters. Combination ($^nC_r$) is selection where order does not matter. $n!$ is total arrangements of $n$ unique items.',
        shortcut: 'Letters Anagrams: Arrangements of a word with repeating letters of frequency $p, q$ is $\\frac{n!}{p! \\cdot q!}$. For example, "ENGLISH" has $7$ unique letters $\\implies 7!$.',
        trap: 'When items "must sit together", bind them as a single entity, arrange the group, then multiply by the arrangements *within* that group.',
        formulas: [
          { name: 'Permutations', formula: '^nP_r = \\frac{n!}{(n-r)!}' },
          { name: 'Combinations', formula: '^nC_r = \\frac{n!}{r!(n-r)!}' }
        ],
        examples: [
          {
            q: 'How many ways can you arrange letters in the word "ENGLISH"?',
            sol: 'The word contains $7$ unique letters: E, N, G, L, I, S, H. Number of ways = $7! = 5040$.',
            shortcutUsed: 'Factorial arrangement'
          }
        ]
      },
      {
        id: 'probability',
        title: 'Probability',
        concept: 'Probability is the likelihood of an event: $P(E) = \\frac{\\text{Number of Favorable Outcomes}}{\\text{Total Outcomes}}$. Ranges from $0$ to $1$.',
        shortcut: 'Or vs And: "Or" signals addition ($+$), while "And" signals multiplication ($\\cdot$). Selection of cards or balls uses combinations: $\\frac{^{n_1}C_{r_1} \\cdot ^{n_2}C_{r_2}}{^NC_R}$.',
        trap: 'Ensure to reduce the total outcomes when cards or balls are selected without replacement.',
        formulas: [
          { name: 'Basic Probability', formula: 'P(E) = \\frac{n(E)}{n(S)}' },
          { name: 'Complementary Event', formula: 'P(E\') = 1 - P(E)' }
        ],
        examples: [
          {
            q: 'A bag contains $4$ red balls and $7$ green balls. If one ball is picked, what is the probability that it is red?',
            sol: 'Favorable (red) = $4$. Total balls = $4 + 7 = 11$. Probability = $\\frac{4}{11}$.',
            shortcutUsed: 'Favorable/Total outcomes'
          }
        ]
      },
      {
        id: 'averages',
        title: 'Averages',
        concept: 'An average (arithmetic mean) represents the central value of a set of numbers. It is calculated by dividing the sum of all values by the total number of values: $\\text{Average} = \\frac{\\text{Sum of values}}{n}$. If a new value is added, the new sum becomes $\\text{Old Sum} + \\text{New Value}$ and the count increases to $n + 1$.',
        shortcut: 'Deviation Method: Instead of doing large additions and divisions, assume a "base average" close to the numbers. Calculate the deviation of each number from this base. Add the deviations, divide by $n$, and add this deviation average to your assumed base. Example: For $125, 154, 136, 144, 162, 173$, assume base $= 150$. Deviations $= -25, +4, -14, -6, +12, +23$. Sum of deviations $= -6$. Average deviation $= \\frac{-6}{6} = -1$. Correct Average $= 150 - 1 = 149$.',
        trap: 'Watch out for weighted averages. If group A has $n_1$ members with average $A_1$ and group B has $n_2$ members with average $A_2$, the combined average is $\\frac{n_1 A_1 + n_2 A_2}{n_1 + n_2}$, NOT $\\frac{A_1 + A_2}{2}$ unless $n_1 = n_2$.',
        formulas: [
          { name: 'Arithmetic Mean', formula: '\\text{Average} = \\frac{\\text{Sum}}{n}' },
          { name: 'Weighted Average', formula: 'A_{\\text{w}} = \\frac{n_1 A_1 + n_2 A_2}{n_1 + n_2}' },
          { name: 'Average of First n Natural Numbers', formula: '\\text{Avg} = \\frac{n + 1}{2}' }
        ],
        examples: [
          {
            q: 'The average height of a class of $40$ students is $166\\text{ cm}$. A new student of height $184\\text{ cm}$ replaces an old student, causing the class average to increase by $1\\text{ cm}$. Find the height of the replaced student.',
            sol: 'Increase in average of $40$ students by $1\\text{ cm}$ means the sum of heights increased by $40 \\cdot 1 = 40\\text{ cm}$. The new student is $40\\text{ cm}$ taller than the replaced student. Replaced student height $= 184 - 40 = 144\\text{ cm}$.',
            shortcutUsed: 'Net Deviation Offset'
          }
        ]
      },
      {
        id: 'profit-loss',
        title: 'Profit & Loss',
        concept: 'Profit and Loss calculations compare the Cost Price (CP) and Selling Price (SP) of items. Profit occurs when $\\text{SP} > \\text{CP}$, and Loss occurs when $\\text{CP} > \\text{SP}$. Profit/Loss percentages are always calculated relative to the Cost Price: $\\text{Profit \\%} = \\frac{\\text{SP} - \\text{CP}}{\\text{CP}} \\cdot 100$.',
        shortcut: 'Multiplier Rule: Avoid multiple formula steps by converting percentages directly to multipliers. For instance, a $20\\%$ profit means $\\text{SP} = 1.20 \\cdot \\text{CP}$. A $15\\%$ loss means $\\text{SP} = 0.85 \\cdot \\text{CP}$. For successive discounts of $d_1\\%$ and $d_2\\%$, the net discount is $(d_1 + d_2 - \\frac{d_1 d_2}{100})\\%$.',
        trap: 'When a shopkeeper sells two items at the same selling price (SP), one at a profit of $X\\%$ and the other at a loss of $X\\%$, there is ALWAYS a net loss. The net loss percentage is given by $\\left(\\frac{X}{10}\\right)^2 \\%$.',
        formulas: [
          { name: 'Profit Percentage', formula: '\\text{Profit \\%} = \\frac{\\text{SP} - \\text{CP}}{\\text{CP}} \\cdot 100' },
          { name: 'Selling Price from Profit', formula: '\\text{SP} = \\text{CP} \\cdot \\left(1 + \\frac{P}{100}\\right)' },
          { name: 'Equivalent Successive Discount', formula: 'd_{\\text{net}} = d_1 + d_2 - \\frac{d_1 d_2}{100}' }
        ],
        examples: [
          {
            q: 'A dealer sells two articles for ₹$990$ each. On one he gains $10\\%$ and on the other he loses $10\\%$. Find his overall profit or loss percentage.',
            sol: 'Since the Selling Price is the same for both articles and the gain/loss percentage is equal ($10\\%$), there is always a net loss. Net loss percentage $= \\left(\\frac{10}{10}\\right)^2 = 1\\%$.',
            shortcutUsed: 'Symmetric SP Profit-Loss Shortcut'
          }
        ]
      }
    ]
  },
  {
    id: 'logical',
    title: 'Logical Reasoning',
    description: 'Deconstruct series patterns, decode blood lines, and navigate directions with ease.',
    topics: [
      {
        id: 'series',
        title: 'Number & Letter Series',
        concept: 'Series questions require finding a logical rule linking a sequence of numbers or letters. Rules can involve arithmetic operations, exponents, or alternating patterns.',
        shortcut: 'Difference Method: For number series, write the differences between consecutive terms. If a pattern is not visible, check the differences of the differences (Double Difference). Most arithmetic series resolve in double differences.',
        trap: 'Never assume a pattern based on only the first two terms. Always verify the rule across the entire series before calculating the missing number.',
        formulas: [
          { name: 'Common Differences', formula: 'd = T_n - T_{n-1}' },
          { name: 'Square Numbers series', formula: 'T_n = n^2 \\text{ or } T_n = n^2 \\pm c' }
        ],
        examples: [
          {
            q: 'Find the next number in the series: $2, 6, 12, 20, 30, ?$',
            sol: 'Look at differences: $6-2=4$; $12-6=6$; $20-12=8$; $30-20=10$. The differences are $4, 6, 8, 10$. The next difference is $12$. Next term = $30 + 12 = 42$. (Alternative rule: $n(n+1) \\implies 6 \\cdot 7 = 42$).',
            shortcutUsed: 'Constant Difference Increment'
          }
        ]
      },
      {
        id: 'blood-relations',
        title: 'Blood Relations',
        concept: 'Draw a family tree. Group generations horizontally (grandparents above, parents middle, children below). Represent genders clearly ($+$ for male, $-$ for female) and marriages with equal signs ($=$).',
        shortcut: 'Backwards Translation: Start reading statements from the end. For example, "my father\'s only son\'s father" $\\implies$ "my father\'s only son" is me (if male) or my brother, and his father is my father. Working backwards simplifies complex chains.',
        trap: 'Do not assume a person\'s gender based on their name. A name like Kiran or Bobby can belong to a male or female. Determine gender strictly from pronouns or relationships (e.g. uncle, sister).',
        formulas: [
          { name: 'Generation Gap Offset', formula: 'G_{\\text{grandparent}} = +2 \\mid G_{\\text{parent}} = +1 \\mid G_{\\text{child}} = -1' }
        ],
        examples: [
          {
            q: 'Pointing to a photograph, Ramesh says, "This man\'s son is my son\'s father." How is the man in the photo related to Ramesh?',
            sol: 'Break it down: "My son\'s father" is Ramesh himself. The statement becomes: "This man\'s son is Ramesh." Thus, the man in the photo is Ramesh\'s father.',
            shortcutUsed: 'Backwards pronoun substitution'
          }
        ]
      },
      {
        id: 'coding-decoding',
        title: 'Coding & Decoding',
        concept: 'Coding-decoding involves deciphering a hidden pattern that shifts or substitutes letters/words in a sentence.',
        shortcut: 'Alphabet Numbering Chart: Memorize or write the alphabet with $1\\text{ to }13$ ($A\\text{ to }M$) on top, and $14\\text{ to }26$ ($N\\text{ to }Z$) directly underneath. This lets you read position values and opposite pairs (e.g., A-Z, B-Y, H-S) instantly. Use the acronym EJOTY ($5, 10, 15, 20, 25$) to recall letter values quickly.',
        trap: 'In phrase coding (e.g., "134 means you are well"), never assume the first word matches the first digit. You must compare multiple phrases to find common words and digits.',
        formulas: [
          { name: 'EJOTY positions', formula: 'E=5, J=10, O=15, T=20, Y=25' },
          { name: 'Opposite Alphabet Sum', formula: 'P_{\\text{start}} + P_{\\text{end}} = 27' }
        ],
        examples: [
          {
            q: 'If MANGO is coded as NBOIP in a secret language, how will GRAPES be coded?',
            sol: 'Compare MANGO and NBOIP: $M(+1)\\implies N$, $A(+1)\\implies B$, $N(+1)\\implies O$, $G(+1)\\implies I$, $O(+1)\\implies P$. Every letter is shifted by $+1$. Apply to GRAPES: $G(+1)\\implies H$, $R(+1)\\implies S$, $A(+1)\\implies B$, $P(+1)\\implies Q$, $E(+1)\\implies F$, $S(+1)\\implies T$. Answer: HSBQFT.',
            shortcutUsed: 'Constant alphabet shifts'
          }
        ]
      },
      {
        id: 'seating',
        title: 'Seating Arrangements',
        concept: 'Arranging people circular or linear based on left/right constraints. In a circular table:\n- If facing $INWARDS$: "Left" means Clockwise, "Right" means Counter-Clockwise.\n- If facing $OUTWARDS$: Directions are reversed.',
        shortcut: 'Anchor Placing Trick: Always start by placing the first person (usually the one with the most relational links) at the bottom ($6$ o\'clock position). Since this matches your left/right perspective, it prevents hand-confusion throughout the rest of the problem.',
        trap: 'Do not confuse "immediate left" with "left". "A is left of B" means A is somewhere in the left semicircle from B. "A is immediate left of B" means A is sitting directly adjacent to B on the left.',
        formulas: [
          { name: 'Circular direction (Facing In)', formula: '\\text{Left} = \\text{Clockwise} \\mid \\text{Right} = \\text{Anti-Clockwise}' }
        ],
        examples: [
          {
            q: 'A, B, C, D, E, F sit in a circle facing the center. A is second to the left of C. B is immediate right of A. D is third to the left of E. Who is opposite to A?',
            sol: 'Place C at $6$ o\'clock. A (second to left/clockwise) is at $10$ o\'clock. B (immediate right/counter-clockwise from A) is at $12$ o\'clock. D is opposite E (since third to left in a 6-person circle is opposite). The remaining spots are filled. A is opposite D.',
            shortcutUsed: 'Anchor placing & opposite calculations'
          }
        ]
      },
      {
        id: 'directions',
        title: 'Directions',
        concept: 'Direction problems track movements on a 2D Cartesian plane. Cardinal directions are North ($+y$), South ($-y$), East ($+x$), and West ($-x$).',
        shortcut: 'Vector Cancellation: Track total movements along x-axis and y-axis separately. For instance, walking $10\\text{m}$ North then $10\\text{m}$ South cancels out. Distance from origin is calculated via Pythagoras: $d = \\sqrt{x^2 + y^2}$.',
        trap: 'Always draw standard compass axes before mapping movements to avoid directional confusion.',
        formulas: [
          { name: 'Distance (Pythagoras)', formula: 'd = \\sqrt{x^2 + y^2}' }
        ],
        examples: [
          {
            q: 'A man walks $5\\text{ km}$ North, turns right and walks $10\\text{ km}$, turns right and walks $5\\text{ km}$, then turns left and walks $3\\text{ km}$. How far is he from start?',
            sol: 'North $5$ and South $5$ cancel each other. East walks are $10$ and $3$. Net $x = 13$ (East), Net $y = 0$. Distance = $13\\text{ km}$.',
            shortcutUsed: 'Axis tracking cancellation'
          }
        ]
      },
      {
        id: 'venn-diagrams',
        title: 'Venn Diagrams',
        concept: 'Venn diagrams represent relationships between sets. Standard formula for two sets: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$. For three sets: add all, subtract double intersections, add triple intersection.',
        shortcut: 'Visual Overlap Matching: When working with Venn diagrams, always populate the innermost intersection first (e.g., "all three subjects") and work outwards to avoid double counting.',
        trap: 'Be careful with phrases like "only A" vs "A". "A" includes elements that overlap with B and C. "Only A" does not.',
        formulas: [
          { name: 'Union of 2 sets', formula: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)' }
        ],
        examples: [
          {
            q: 'In a class of $50$ students, $30$ like Tea, $25$ like Coffee, and $10$ like both. How many like neither?',
            sol: 'Union (Tea or Coffee) = $30 + 25 - 10 = 45$. Neither = Total - Union = $50 - 45 = 5$ students.',
            shortcutUsed: 'Venn Union formula'
          }
        ]
      },
      {
        id: 'syllogisms',
        title: 'Syllogisms',
        concept: 'Tests logical arguments consisting of statements and conclusions. Venn diagrams are used to verify validity.',
        shortcut: 'Neither-follows rule: If statements are "All A are B" and "Some B are C", you cannot conclude anything about A and C. There is a potential overlap, but it is not mandatory.',
        trap: 'Do not rely on real-world logic (e.g., "All chairs are tables" is logically true in syllogisms if stated as a premise).',
        formulas: [
          { name: 'Valid conclusion condition', formula: '\\text{True in } ALL \\text{ Venn configurations}' }
        ],
        examples: [
          {
            q: 'Statements: All cats are dogs. Some dogs are rats. Find valid conclusion: (I) Some cats are rats. (II) Some rats are cats.',
            sol: 'Cats are subset of Dogs. Rats overlap with Dogs, but may not overlap with Cats. Thus, neither conclusion follows.',
            shortcutUsed: 'Overlap check'
          }
        ]
      },
      {
        id: 'water-mirror',
        title: 'Water & Mirror Images',
        concept: 'Mirror images reflect vertically ($x$-axis inversion: Left becomes Right). Water images reflect horizontally ($y$-axis inversion: Top becomes Bottom).',
        shortcut: 'Line-by-Line reflection: Points closest to the mirror remain closest to the mirror in the image. Top in water image becomes bottom.',
        trap: 'Never rotate shapes; reflect them along the appropriate axis.',
        formulas: [
          { name: 'Mirror reflection', formula: 'f(x,y) \\implies f(-x,y)' },
          { name: 'Water reflection', formula: 'f(x,y) \\implies f(x,-y)' }
        ],
        examples: [
          {
            q: 'What is the mirror image of the word "VITE"?',
            sol: 'Reflect left-to-right: E reverses, T is symmetric, I is symmetric, V is symmetric. Sequence reverses: "ETIV" (with reversed E).',
            shortcutUsed: 'Sequence inversion'
          }
        ]
      }
    ]
  },
  {
    id: 'verbal',
    title: 'Verbal Ability',
    description: 'Learn root word associations, grammatical shortcuts, and reading strategies.',
    topics: [
      {
        id: 'para-jumbles',
        title: 'Para Jumbles',
        concept: 'Para jumbles require arranging a set of scattered sentences to form a coherent, logical paragraph.',
        shortcut: '5-Step Ordering:\n1. Identify the opener: Usually a broad, general statement (no pronouns or contrast words like "but", "however").\n2. Find mandatory pairs: Link nouns to their pronouns or full names to acronyms.\n3. Identify chronological/cause-effect links.\n4. Locate transition words (consequently, thus, finally) to find the closing sentence.\n5. Match against options to eliminate errors.',
        trap: 'Do not try to order the sentences from scratch without looking at the options. Use the options to test the position of the opener and mandatory pairs to save time.',
        formulas: [
          { name: 'Mandatory Pairing relation', formula: '\\text{Noun}_A \\implies \\text{Pronoun}_B' }
        ],
        examples: [
          {
            q: 'Arrange: (A) But discipline requires sacrifice. (B) Success is not accidental. (C) Without sacrifice, there is no success. (D) It is the result of discipline.',
            sol: '(B) is the general opening statement. (D) explains what success is ("It is the result of..."), forming BD. (A) introduces contrast about discipline ("But discipline..."). (C) concludes ("Without sacrifice..."). The sequence is BDAC.',
            shortcutUsed: 'General opener + Pronoun link'
          }
        ]
      },
      {
        id: 'grammar-hacks',
        title: 'Error Spotting & Grammar Hacks',
        concept: 'Aptitude tests focus on specific high-frequency grammar rules, such as subject-verb agreement, pronoun usage, and modifiers.',
        shortcut: 'High-Frequency Rules:\n- **Each / Every / Either / Neither** are singular and take singular verbs (e.g., "Each of the students *has* submitted" - NOT "have").\n- **One of the + [Plural Noun] + [Singular Verb]** (e.g., "One of my friends *is* going" - NOT "are").\n- **Between** is used for exactly $2$ items, **Among** for $3$ or more.\n- **Fewer** is for countable nouns (fewer books); **Less** is for uncountable nouns (less water).',
        trap: 'Avoid redundancy errors. Expressions like "return back", "revert back", "reason why... because", or "future plans" are redundant and grammatically incorrect. Choose options that remove the duplicate meaning.',
        formulas: [
          { name: 'Quantifier constraint', formula: '\\text{Fewer } (\\mathbb{N}_C) \\iff \\text{Less } (\\mathbb{R}_U)' },
          { name: 'Singular Agreement constraint', formula: '\\text{Each/Neither/Either} \\implies V_{\\text{singular}}' }
        ],
        examples: [
          {
            q: 'Identify the error: "Each of the new cars in the showroom have a premium interior package."',
            sol: 'The subject is "Each", which is singular. The helping verb "have" must be replaced with the singular "has". Correct: "... showroom has a premium..."',
            shortcutUsed: 'Subject-Verb matching rule'
          }
        ]
      }
    ]
  }
];
