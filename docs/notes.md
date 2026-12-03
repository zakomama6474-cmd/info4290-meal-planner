# Development Notes

## Architecture

React
↓
FastAPI
↓
PostgreSQL

## Major Features

### Meal Planning
- Create meals
- Display meals

### Grocery Budgeting
- Estimated meal cost
- Total meal cost
- Remaining budget

### Weekly Meal Planning
- Assign meals to days
- Display planned meals

### CNF Integration
- Imported food_name.csv
- Imported nutrient_name.csv
- Imported nutrient_amount.csv
- Built CNF search queries
- Implemented CNF candidate matching

## Known Limitations

- Meal names do not always directly correspond to CNF food entries.
- Authentication was not implemented.
- Preference-based filtering was not completed.

## Future Work

- Authentication
- Improved CNF matching
- Meal-to-food mapping automation
- Advanced nutritional analysis