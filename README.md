# Pantry Pal

Track what is in your kitchen and get reminded before food expires.

## Run

```
npm install
npm start
```

## API

- `GET /items` list items
- `POST /items` add an item (`name`, `qty`, `expires`, `category`)
- `GET /items/expiring` items expiring in 3 days
- `GET /items/shopping-list` items that ran out
