<div align="center">
  <img src="icons/icon.png" width="150" />
  <h1>API Collection Docs</h1>
</div>

Documentation, OpenAPI specifications and Postman collections for my APIs published on RapidAPI.

**Website:** https://pat992.github.io/api_collection_docs/

The website shows the documentation of every API and an interactive API reference, where requests can be sent directly from the browser with your RapidAPI key.

### APIs

| API | Documentation | RapidAPI |
| --- | --- | --- |
| Jobs API | [jobs_api](jobs_api/README.md) | [jobs-api14](https://rapidapi.com/Pat92/api/jobs-api14) |
| Forex API | [forex_api](forex_api/README.md) | [forex-api2](https://rapidapi.com/Pat92/api/forex-api2) |
| LinkedIn API | [linkedin_api](linkedin_api/README.md) | [linkedin-api15](https://rapidapi.com/Pat92/api/linkedin-api15) |
| Indeed API | [indeed_api](indeed_api/README.md) | [indeed-api7](https://rapidapi.com/Pat92/api/indeed-api7) |
| Page Summary API | [page-summary_api](page-summary_api/README.md) | [page-summary-api](https://rapidapi.com/Pat92/api/page-summary-api) |
| Soundcloud API | [soundcloud_api](soundcloud_api/README.md) | [soundcloud-api3](https://rapidapi.com/Pat92/api/soundcloud-api3) |

### Contents
Each folder corresponds to a different API and contains:

| File | Description |
| --- | --- |
| `README.md` | Documentation of all endpoints with parameters, example requests and responses |
| `openapi.json` | OpenAPI specification |
| `postman.collection.json` | Postman collection |

### How to use a collection
1. Subscribe to the API you want to use.
2. Open Postman and click **Import**.
3. Choose one of the following methods:
   - Paste the collection URL directly.
   - Open the URL in your browser, right-click the page, save it as a JSON file, then import that file into Postman.
4. After importing, open the collection’s **Variables** tab and replace the `x-rapidapi-key` with your own RapidAPI key.

Once your variables are set, you can start exploring the endpoints and testing requests directly from Postman.
