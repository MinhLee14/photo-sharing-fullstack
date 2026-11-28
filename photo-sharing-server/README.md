## Run the API

1. Create a `.env` file in this directory and set `DB_URL` to the MongoDB
   connection string.
2. Run `yarn install` once, then start the server with `yarn start`.
3. If the database needs the sample records, run `node db/dbLoad.js`. This
   command replaces the existing users, photos, and schema metadata.
4. Start the frontend separately. It calls `http://localhost:8081` by default;
   set `REACT_APP_API_URL` if the server uses another address.

The API provides `GET /user/list`, `GET /user/:id`, and
`GET /photosOfUser/:id`. Photo files are served from `/images/:fileName`.

