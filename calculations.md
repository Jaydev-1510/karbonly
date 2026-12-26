# How the footprint is calculated

The idea is simple: **activity × emission factor = kg of CO₂**.

For example, if you use 100 units of electricity and each unit causes 0.71 kg of CO₂, that is 100 × 0.71 = 71 kg of CO₂.

All results are added up for one year, then divided by 1000 to get tonnes.

## Emission factors used

| What                      | Factor                 |
| ------------------------- | ---------------------- |
| Electricity               | 0.71 kg per unit (kWh) |
| LPG cylinder (14.2 kg)    | 42 kg per cylinder     |
| Two-wheeler               | 0.05 kg per km         |
| Car                       | 0.15 kg per km         |
| Bus or auto               | 0.04 kg per km         |
| Train                     | 0.015 kg per km        |
| Domestic flight (one way) | 150 kg per flight      |
| New clothes               | 8 kg per item          |

Diet is a fixed yearly value:

| Diet               | kg per year |
| ------------------ | ----------- |
| Vegan              | 600         |
| Vegetarian         | 800         |
| Eggs and some meat | 1100        |
| Meat most days     | 1700        |

## The four formulas

**1. Home** (shared between everyone in the house)

```
home = (kwh × 12 × 0.71 + lpg × 42) ÷ people
```

**2. Travel** (weekly distances are multiplied by 52 weeks)

```
travel = 52 × (bike × 0.05 + car × 0.15 + bus × 0.04) + train × 0.015 + flights × 150
```

**3. Food**

```
food = value of the chosen diet
```

**4. Clothes** (monthly items are multiplied by 12 months)

```
clothes = items × 12 × 8
```

## Total

```
total (kg)     = home + travel + food + clothes
total (tonnes) = total ÷ 1000
trees needed   = total (kg) ÷ 21
```

One grown tree absorbs about 21 kg of CO₂ a year, so "trees needed" shows how many trees it would take to absorb your yearly total.

## Worked example (default values)

| Part      | Working                                                 | kg            |
| --------- | ------------------------------------------------------- | ------------- |
| Home      | (150 × 12 × 0.71 + 8 × 42) ÷ 4                          | 403.5         |
| Travel    | 52 × (30 × 0.05 + 20 × 0.15 + 40 × 0.04) + 1500 × 0.015 | 339.7         |
| Food      | vegetarian                                              | 800           |
| Clothes   | 2 × 12 × 8                                              | 192           |
| **Total** |                                                         | **1735.2 kg** |

That is about **1.7 tonnes** a year, or roughly **83 trees**.

## Good to know

- These are rounded estimates, so treat the result as a ballpark, not an exact figure.
- Factors change over time (the electricity grid gets cleaner), so check recent sources such as the CEA or IPCC before relying on them.
- Keep all factors in one place in your code so they are easy to update.
