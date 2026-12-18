# Jobs API

This API allows you to discover employment opportunities from various providers, as well as income information.

## Table of contents
- 1 Job search Indeed
	- 1.1 Search Indeed jobs
	- 1.2 Get Indeed job details
- 2 Job search Naukri
	- 2.1 Search Naukri jobs
	- 2.2 Get Naukri job details
- 3 Job search Naukrigulf
	- 3.1 Search Naukrigulf jobs
	- 3.2 Get Naukrigulf job details
- 4 Job search Xing
	- 4.1 Search Xing jobs
	- 4.2 Get Xing job details
- 5 Job search LinkedIn
	- 5.1 Search LinkedIn jobs
	- 5.2 Get LinkedIn job details
	- 5.3 Search and list organization IDs
	- 5.4 Search and list Geo IDs
- 6 Salary range
	- 6.1 Get job titles
	- 6.2 Get job salaries
- 7 Job search Bing
	- 7.1 Search Bing jobs
	- 7.2 Get Bing job details
- 8 Errors and warnings
	- 8.1 Errors
	- 8.2 Warnings


## 1 Job search Indeed

### 1.1 Search Indeed jobs

Get a list with details of jobs from Indeed.

**URL:** `/v2/indeed/search`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Optional**<br>Keywords, job-title, company-name, position or any other relevant search-query. | false | Java |
| location | string | - | **Optional**<br>Location of the job offer, like city, towns or provinces. | false | Zurich |
| countryCode | string | - | **Required if token is not set**<br>Parameter to get the titles for the required county.<br>**Allowed format**<br>^[A-Za-z]{2}$ | true | ch |
| sortType | string | relevance or date | **Optional**<br>Sorting of the results, can either be by `relevance` or by `date`, will be set to `relevance` by default.<br>**Allowed values**<br>relevance or date | false | relevance |
| radius | integer | - | **Optional**<br>Distance of the job offers from the location.<br>**Allowed format**<br>^[0-9]+$ | false | 20 |
| radiusType | string | km or miles | **Optional**<br>Type of the distance, can either be `km` or `miles`, will be set to `km` by default.<br>**Allowed values**<br>km or miles | false | km |
| token | string | - | **Optional**<br>Pagination token from previous response as the `meta.nextToken` to get the next batch of results. | false |  |


#### Request example

```
/v2/indeed/search?location=zurich&query=java&countryCode=ch
```

#### Example response

```json
{
  "data": [
    {
      "applyUrl": "https://click.appcast.io/t/Jo4WXZskvtPZ9WgFwqnpCUVCv-vN0fkkJ6ip_S65XSY=",
      "company": {
        "addresses": ["Bethesda, MD"],
        "image": "https://d2q79iu7y748jz.cloudfront.net/s/_squarelogo/256x256/debbff68624041821d0c56fbccbcc330",
        "name": "Lockheed Martin"
      },
      "dateOnIndeedTimestamp": -2023594907,
      "datePublishedTimestamp": -749158656,
      "description": "Job ID: 691465BR\nDate posted: Nov. 30, 2025...",
      "id": "56a1b7550fa78bba",
      "location": {
        "country": "United States",
        "countryCode": "US",
        "location": "King of Prussia, PA"
      },
      "title": "Java Software Engineer III"
    },
    {
      "applyUrl": "https://click.appcast.io/t/q7vuN9iOmz3dRG2xAe7KoxP7I6Z7SQdG-wpiMdJf9nw=",
      "company": {
        "addresses": ["Bethesda, MD"],
        "image": "https://d2q79iu7y748jz.cloudfront.net/s/_squarelogo/256x256/debbff68624041821d0c56fbccbcc330",
        "name": "Lockheed Martin"
      },
      "dateOnIndeedTimestamp": -2023595367,
      "datePublishedTimestamp": -749158656,
      "description": "Job ID: 698997BR\nDate posted: Nov. 30, 2025...",
      "id": "6c588ac5af1876cc",
      "location": {
        "country": "United States",
        "countryCode": "US",
        "location": "King of Prussia, PA"
      },
      "title": "Java Software Engineer III- Space Mission Applications"
    },
    {
      "applyUrl": "https://click.appcast.io/t/TgmDjYI9cOSltDS4D0tQ4RxKivariwQLFIXeX5CIrPk=",
      "company": { "addresses": [], "image": "", "name": "GEICO" },
      "dateOnIndeedTimestamp": -2023807598,
      "datePublishedTimestamp": -2106525952,
      "description": "At GEICO, we offer a rewarding career...",
      "id": "5f9b5f874e6ab3a5",
      "location": {
        "country": "United States",
        "countryCode": "US",
        "location": "Chevy Chase, MD"
      },
      "title": "Staff Engineer - Applied AI"
    },
    {
      "applyUrl": "https://click.appcast.io/t/oP7qQFlODRAEfszK6tVzUXyMH5xMSoExd3UgIeLXVRQ=",
      "company": { "addresses": [], "image": "", "name": "GEICO" },
      "dateOnIndeedTimestamp": -2023808358,
      "datePublishedTimestamp": -2106525952,
      "description": "At GEICO, we offer a rewarding career...",
      "id": "2bcbfe330ed5c52f",
      "location": {
        "country": "United States",
        "countryCode": "US",
        "location": "New York, NY"
      },
      "title": "Senior Staff ML Engineer, Fraud Risk Modeling"
    }
  ],
  "meta": {
    "position": 0,
    "count": 20,
    "nextToken": "dD1BQlFBQVFBVUFBQUFBQ..."
  },
  "_links": {
    "self": "/v2/indeed/search?countryCode=us&query=java",
    "next": "/v2/indeed/search?token=dD1BQlFBQVFBVUFBQUFBQ..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```

### Pagination

To get the next batch of results the `meta.nextToken` from the response can be used.
For how the request should look, the `_links.next` gives an example.

Generally the other URL-parameters can be left out if the `token` is set, but it will work even when the other
parameters are present.

#### nextToken example from response:

```json
{
  "data": [],
  "meta": {
    "nextToken": "dG9rZW49ODY5ODU..."
  },
  "_links": {
    "next": "/v2/indeed/search?token=dG9rZW49ODY5ODU..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}
```

#### token example request:

`/v2/indeed/search?token=dG9rZW49ODY5ODU...`



### 1.2 Get Indeed job details

Get job details by its ID, use the `/v2/indeed/search` endpoint to search for jobs and get valid IDs.

**URL:** `/v2/indeed/get`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| id | string | - | **Required**<br>ID of the job, to get allowed values, use the `search` endpoint. | true |  |


#### Request example

```
/v2/indeed/get?id=aWQ9ODRiYzJmMjY5ZTZlNGFkYjtjYz11cw==
```

#### Example response

```json
{
    "data": {
        "applyUrl": "https://careers.alaska.edu/jobs/junior-software-engineer-alaska-satellite-facility-asf-fairbanks-alaska-united-states",
        "company": {
            "addresses": [
                "2025 Yukon Drive, Fairbanks, AK 99775"
            ],
            "image": "https://d2q79iu7y748jz.cloudfront.net/s/_squarelogo/256x256/20a95ff792bbde097a2d4106d339944a",
            "name": "University of Alaska"
        },
        "dateOnIndeedTimestamp": 1788250823727,
        "datePublishedTimestamp": 1788238800000,
        "description": "533372\nFairbanks, Alaska, United States\nHybrid\nOn Campus\nRemote\nRemote within Alaska...",
        "id": "aWQ9NTI1YjhhN2I1MGY2NzAwYTtjYz11cw==",
        "location": {
            "country": "United States",
            "countryCode": "US",
            "location": "Fairbanks, AK"
        },
        "title": "Junior Software Engineer - Alaska Satellite Facility (ASF)"
    },
    "_links": {
        "self": "/v2/indeed/get?id=aWQ9NTI1YjhhN2I1MGY2NzAwYTtjYz11cw%3D%3D"
    },
    "errors": [],
    "warnings": [],
    "hasError": false,
    "hasWarning": false
}

```


## 2 Job search Naukri

### 2.1 Search Naukri jobs

Get a list of jobs, use the `/v2/naukri/get` for more information on a specific job.

**URL:** `/v2/naukri/search`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Optional**<br>Keywords, job-title, company-name, position or any other relevant search-query. | false | Java |
| location | string | - | **Optional**<br>Location of the job offer, like country or city in any combination. | false | Bengaluru |
| datePosted | string | month, week or day | **Optional**<br>The maximum age of when a result was added to Naukri, will return everything by default.<br>**Allowed values**<br>month, week or day | false | week |
| remoteOptions | string | remote, hybrid or onSite | **Optional**<br>Filter by remote options, like remote, hybrid, or onSite. Multiple values are possible and need to be separated by semicolon (;). Will return everything if not set.<br>**Allowed values**<br>remote, hybrid or onSite separated by a semicolon (;) | false | remote;hybrid;onSite |
| token | string | - | **Optional**<br>Pagination token from previous response as the `meta.nextToken` to get the next batch of results. | false |  |
| sortType | string | relevance or date | **Optional**<br>Sorting of the results, can either be by `relevance` or by `date`, will be set to `relevance` by default.<br>**Allowed values**<br>relevance or date | false | relevance |


#### Request example

```
/v2/naukri/search?location=Bengaluru&query=java&datePosted=day
```

#### Example response

```json
{
    "data": [
        {
            "companyApplyUrl": "https://apply.workable.com/fortanix/j/6EFD1E6148/",
            "companyName": "Fortanix",
            "createdTs": 1787648026000,
            "description": "Requirements . 8+ years of professional software engineering experience...",
            "experience": {
                "experience": "8-13 Yrs",
                "maximum": 13,
                "minimum": 8
            },
            "id": "250826502780",
            "image": "https://img.naukimg.com/logo_images/groups/v1/mobile/3535104.gif",
            "location": "Bengaluru",
            "naukriUrl": "https://www.naukri.com/job-listings-sr-software-engineer-backend-rust-fortanix-bengaluru-8-to-13-years-250826502780",
            "postedTimeAgo": "30+ Days Ago",
            "ratings": {
                "aggregateRatings": "3.3",
                "reviewsCount": 22,
                "url": "https://www.ambitionbox.com/reviews/fortanix-reviews?utm_campaign=srp_ratings&utm_medium=app&utm_source=naukri"
            },
            "salary": {
                "currency": "INR",
                "maximum": 0.0,
                "minimum": 0.0,
                "salaryHidden": true
            },
            "tagsAndSkills": "Data modeling,Conference Management,Data Security,Microsoft Azure,Architecture,Cloud,Development,AWS",
            "title": "Sr Software Engineer - Backend (Rust)"
        },
        {
            "companyApplyUrl": "https://www.trantorinc.com/careers/roles/senior-software-engineer-rust",
            "companyName": "Trantor",
            "createdTs": 1795436862000,
            "description": "Shift: 1 PM onwards \n . Strong commercial experience developing and maintaining production Rust services...",
            "experience": {
                "experience": "6-11 Yrs",
                "maximum": 11,
                "minimum": 6
            },
            "id": "231126502432",
            "image": "https://img.naukimg.com/logo_images/groups/v1/mobile/2318378.gif",
            "location": "Remote",
            "naukriUrl": "https://www.naukri.com/job-listings-senior-software-engineer-rust-trantor-software-private-limited-remote-6-to-11-years-231126502432",
            "postedTimeAgo": "18 Days Ago",
            "ratings": {
                "aggregateRatings": "3.6",
                "reviewsCount": 271,
                "url": "https://www.ambitionbox.com/reviews/trantor-reviews?utm_campaign=srp_ratings&utm_medium=app&utm_source=naukri"
            },
            "salary": {
                "currency": "INR",
                "maximum": 0.0,
                "minimum": 0.0,
                "salaryHidden": true
            },
            "tagsAndSkills": "Software,Automation,HTTP,Software testing,Programming,Program,Senior,Networking",
            "title": "Senior Software Engineer (Rust)"
        },
        {
            "companyApplyUrl": "https://apply.workable.com/fortanix/j/773D5F3151/",
            "companyName": "Fortanix",
            "createdTs": 1787736031000,
            "description": "Has 3+ years of professional software engineering experience...",
            "experience": {
                "experience": "3-8 Yrs",
                "maximum": 8,
                "minimum": 3
            },
            "id": "260826502070",
            "image": "https://img.naukimg.com/logo_images/groups/v1/mobile/3535104.gif",
            "location": "Hybrid - Hybrid",
            "naukriUrl": "https://www.naukri.com/job-listings-software-engineer-rust-ki-fortanix-hybrid-3-to-8-years-260826502070",
            "postedTimeAgo": "30+ Days Ago",
            "ratings": {
                "aggregateRatings": "3.3",
                "reviewsCount": 22,
                "url": "https://www.ambitionbox.com/reviews/fortanix-reviews?utm_campaign=srp_ratings&utm_medium=app&utm_source=naukri"
            },
            "salary": {
                "currency": "INR",
                "maximum": 0.0,
                "minimum": 0.0,
                "salaryHidden": true
            },
            "tagsAndSkills": "Rust,Distribution,Quality,Tracing,Ai Solutions,Distribution system,Agile,Cyber Security",
            "title": "Software Engineer - Rust (KI)"
        }
    ],
    "meta": {
        "position": 1,
        "count": 10,
        "nextToken": "dD0yO3E9UnVzdDtsPTtzdD07ZHA9O3JvPXJlbW90ZTtoeWJyaWQ7b25TaXRl"
    },
    "_links": {
        "self": "/v2/naukri/search?query=Rust&remoteOptions=remote;hybrid;onSite",
        "next": "/v2/naukri/search?token=dD0yO3E9UnVzdDtsPTtzdD07ZHA9O3JvPXJlbW90ZTtoeWJyaWQ7b25TaXRl"
    },
    "errors": [],
    "warnings": [],
    "hasError": false,
    "hasWarning": false
}

```

### Pagination

To get the next batch of results the `meta.nextToken` from the response can be used.
For how the request should look, the `_links.next` gives an example.

Generally the other URL-parameters can be left out if the `token` is set, but it will work even when the other
parameters are present.

#### nextToken example from response:

```json
{
  "data": [],
  "meta": {
    "nextToken": "dG9rZW49ODY5ODU..."
  },
  "_links": {
    "next": "/v2/naukri/search?token=dG9rZW49ODY5ODU..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}
```

#### token example request:

`/v2/naukri/search?token=dG9rZW49ODY5ODU...`



### 2.2 Get Naukri job details

Get job details by its ID, use the `/v2/naukri/search` endpoint to search for jobs.

**URL:** `/v2/naukri/get`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| id | string | - | **Required**<br>ID of the job, to get allowed values, use the `search` endpoint.<br>**Allowed format**<br>^\d+$ | true |  |


#### Request example

```
/v2/naukri/get?id=160926044463
```

#### Example response

```json
{
    "data": {
        "companyApplyUrl": "https://www.naukri.com/cloudgateway-apply/apply-services/v0/apply/saveCompanyApply?id=&file=041226504443&logstr=jdrestapi",
        "companyName": "Envision Technology Solutions",
        "created": "2026-12-04 18:52:30",
        "description": "",
        "experience": {
            "experience": "2-5 Yrs",
            "maximum": 5,
            "minimum": 2
        },
        "fullDescription": "Job description \n  \nJob Title Senior DevOps Engineer \n  \nLocation ENGINE Bangalore \nExperience Level 810 years \nEmployment Type FullTime \n  \nJob Summary...",
        "id": "041226504443",
        "image": "https://img.naukimg.com/logo_images/groups/v1/mobile/11460746.gif",
        "industry": "IT Services & Consulting",
        "locations": [
            "Mumbai",
            "Nagpur",
            "Thane",
            "Nashik",
            "Pune",
            "Chhatrapati Sambhajinagar"
        ],
        "naukriUrl": "https://www.naukri.com/job-listings-ltim-specialist-industrial-iot-pune-envision...",
        "newRatings": [],
        "ratings": {
            "aggregateRatings": "3.8",
            "reviewsCount": 5,
            "url": "https://www.ambitionbox.com/reviews/envision-technology-solutions-reviews?jobId=naukri_041226504443&utm_source=naukri&utm_campaign=jd_ratings"
        },
        "salary": {
            "currency": "INR",
            "maximum": 0.0,
            "minimum": 0.0,
            "salaryHidden": true
        },
        "title": "LTIM_Specialist - Industrial IoT_Pune"
    },
    "_links": {
        "self": "/v2/naukri/get?id=041226504443"
    },
    "errors": [],
    "warnings": [],
    "hasError": false,
    "hasWarning": false
}

```


## 3 Job search Naukrigulf

### 3.1 Search Naukrigulf jobs

Get a list of jobs, use the `/v2/naukrigulf/get` for more information on a specific job.

**URL:** `/v2/naukrigulf/search`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Optional**<br>Keywords, job-title, company-name, position or any other relevant search-query. | false | Java |
| location | string | - | **Optional**<br>Location of the job offer, like country or city in any combination. | false | Dubai |
| datePosted | string | month, week or day | **Optional**<br>The maximum age of when a result was added to Naukri, will return everything by default.<br>**Allowed values**<br>month, week or day | false | week |
| sortType | string | relevance or date | **Optional**<br>Sorting of the results, can either be by `relevance` or by `date`, will be set to `relevance` by default.<br>**Allowed values**<br>relevance or date | false | relevance |
| token | string | - | **Optional**<br>Pagination token from previous response as the `meta.nextToken` to get the next batch of results. | false |  |


#### Request example

```
/v2/naukrigulf/search?location=Dubai&query=java&datePosted=day
```

#### Example response

```json
{
    "data": [
        {
            "companyName": "Sobha LLC ",
            "createdTs": 1797596043,
            "description": "- \nLead, manage, and motivate a team of minimum 15 contact center agents handling inbound/outbound customer interactions...",
            "experience": {
                "maximum": 15,
                "minimum": 12
            },
            "id": "181226000191",
            "image": "https://static.naukimg.com/ni/nipjp/189985/189985.gif",
            "jobHighlights": [
                "Lead and manage at least 15 contact center agents",
                "Monitor service levels, productivity, and quality standards",
                "Handle escalations and resolve customer issues promptly",
                "Prepare and present performance reports to management"
            ],
            "location": "Dubai - United Arab Emirates (UAE)",
            "naukrigulfUrl": "https://www.naukrigulf.com/contact-center-manager-jobs-in-dubai-uae-in-sobha-llc-12-to-15-years-n-cd-189985-jid-181226000191",
            "title": "Contact Center Manager"
        },
        {
            "companyName": "AL BASTI  MUKTHA LLC  ",
            "createdTs": 1797596028,
            "description": "- \nDesign innovative architectural solutions that meet client needs while adhering to local building codes and regulations...",
            "experience": {
                "maximum": 8,
                "minimum": 5
            },
            "id": "181226000190",
            "image": "https://static.naukimg.com/ni/nipjp/238023/238023.gif",
            "jobHighlights": [
                "Design innovative architectural solutions",
                "Ensure compliance with local building codes",
                "Collaborate with engineers, contractors, and clients",
                "Prepare and review detailed drawings and materials submittals"
            ],
            "location": "Dubai - United Arab Emirates (UAE)",
            "naukrigulfUrl": "https://www.naukrigulf.com/architect-jobs-in-dubai-uae-in-al-basti-muktha-llc-5-to-8-years-n-cd-238023-jid-181226000190",
            "title": "Architect"
        },
        {
            "companyName": "AL BASTI  MUKTHA LLC  ",
            "createdTs": 1797595903,
            "description": "- \nDevelop and implement project logistics plans, considering project timelines, site constraints and material requirements...",
            "experience": {
                "maximum": 8,
                "minimum": 3
            },
            "id": "181226000189",
            "image": "https://static.naukimg.com/ni/nipjp/238023/238023.gif",
            "jobHighlights": [
                "Develop project logistics plans for site constraints",
                "Coordinate delivery schedules and offloading zones",
                "Manage on-site storage and material movement",
                "Prepare logistics schedules and inventory records"
            ],
            "location": "Dubai - United Arab Emirates (UAE)",
            "naukrigulfUrl": "https://www.naukrigulf.com/logistics-engineer-jobs-in-dubai-uae-in-al-basti-muktha-llc-3-to-8-years-n-cd-238023-jid-181226000189",
            "title": "Logistics Engineer"
        }
    ],
    "meta": {
        "position": 1,
        "count": 10,
        "nextToken": "dD0yO3E9O2w9O3N0PTtkcD0="
    },
    "_links": {
        "self": "/v2/naukrigulf/search",
        "next": "/v2/naukrigulf/search?token=dD0yO3E9O2w9O3N0PTtkcD0="
    },
    "errors": [],
    "warnings": [],
    "hasError": false,
    "hasWarning": false
}

```

### Pagination

To get the next batch of results the `meta.nextToken` from the response can be used.
For how the request should look, the `_links.next` gives an example.

Generally the other URL-parameters can be left out if the `token` is set, but it will work even when the other
parameters are present.

#### nextToken example from response:

```json
{
  "data": [],
  "meta": {
    "nextToken": "dG9rZW49ODY5ODU..."
  },
  "_links": {
    "next": "/v2/naukrigulf/search?token=dG9rZW49ODY5ODU..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}
```

#### token example request:

`/v2/naukrigulf/search?token=dG9rZW49ODY5ODU...`



### 3.2 Get Naukrigulf job details

Get job details by its ID, use the `/v2/naukrigulf/search` endpoint to search for jobs.

**URL:** `/v2/naukrigulf/get`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| id | string | - | **Required**<br>ID of the job, to get allowed values, use the `search` endpoint.<br>**Allowed format**<br>^\d+$ | true |  |


#### Request example

```
/v2/naukrigulf/get?id=160926044463
```

#### Example response

```json
{
    "data": {
        "candidateProfile": "- Bachelor's degree in Electrical Engineering, Computer Science, Information Technology...",
        "companyApplyUrl": "",
        "companyName": "Nextstep Consultancy Services",
        "createdTs": 1797322910,
        "description": "- Collaborate with sales teams to understand client ELV (Extra-Low Voltage) requirements and business objectives...",
        "experience": {
            "maximum": 7,
            "minimum": 3
        },
        "id": "151226000123",
        "image": "",
        "industry": "IT - Software Services",
        "jobHighlights": [
            "Design and propose ELV system solutions",
            "Develop technical proposals, BoMs, and cost estimations",
            "Conduct technical presentations and demonstrations"
        ],
        "location": "Doha - Qatar",
        "naukrigulfUrl": "https://www.naukrigulf.com/pre-sales-elv-jobs-in-doha-qatar-in-nextstep-consultancy-services-3-to-7-years-n-cd-384724-jid-151226000123",
        "salary": {
            "currency": "QAR",
            "maximum": 7000.0,
            "minimum": 3000.0,
            "salaryHidden": false
        },
        "title": "Pre-Sales ELV"
    },
    "_links": {
        "self": "/v2/naukrigulf/get?id=151226000123"
    },
    "errors": [],
    "warnings": [],
    "hasError": false,
    "hasWarning": false
}

```


## 4 Job search Xing

### 4.1 Search Xing jobs

Get a list of jobs, use the `/v2/xing/get` for more information on a specific job.

**URL:** `/v2/xing/search`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Required if token is not set**<br>Keywords, job-title, company-name, position or any other relevant search-query. | true | Java |
| location | string | - | **Optional**<br>Location of the job offer, like country or city in any combination - locations should be written in german, as Xing is a german speaking job-market. | false | Schweiz |
| datePosted | string | week, day, month or empty | **Optional**<br>The maximum age of when a result was added to Xing, will return everything by default.<br>**Allowed values**<br>week, day, month or empty | false | week |
| employmentTypes | string | contractor, fulltime, intern, parttime, seasonal, temporary or voluntary | **Optional**<br>Filter by job-types, like fulltime, contractor, etc. Multiple values are possible and need to be separated by semicolon (;). Will return everything by default.<br>**Allowed values**<br>contractor, fulltime, intern, parttime, seasonal, temporary or voluntary separated by a semicolon (;) | false | contractor;fulltime;intern;parttime;seasonal;temporary;voluntary |
| careerLevels | string | student, entry, professional, manager, executive or seniorExecutive | **Optional**<br>Filter by career-levels, like intern, manager, etc. Multiple values are possible and need to be separated by semicolon (;). Will return everything by default.<br>**Allowed values**<br>student, entry, professional, manager, executive or seniorExecutive separated by a semicolon (;) | false | student;entry;professional;manager;executive;seniorExecutive |
| remoteOptions | string | remote, hybrid or onSite | **Optional**<br>Workplace type, like remote, hybrid or on-site. Multiple values are possible and need to be separated by semicolon (;). Will return everything by default.<br>**Allowed values**<br>remote, hybrid or onSite separated by a semicolon (;) | false | remote;hybrid;onSite |
| minimumSalary | integer | - | **Optional**<br>Minimum yearly salary for the posted jobs. Will return everything by default.<br>**Allowed format**<br>^[0-9]+$ | false | 1000 |
| token | string | - | **Optional**<br>Pagination token from previous response as the `meta.nextToken` to get the next batch of results. | false |  |


#### Request example

```
/v2/xing/search?location=zurich&query=java&datePosted=day
```

#### Example response

```json
{
  "data": [
    {
      "company": "Amadeus Fire AG",
      "dateUpdated": "2026-01-03T12:05:52Z",
      "employmentType": "Full-time",
      "id": "a2Fpc2Vyc2xhdXRlcm4...",
      "image": "https://www.xing.com/imagecache/public/...",
      "location": "Kaiserslautern",
      "salary": { "currency": "EUR", "maximum": 70000, "minimum": 60000 },
      "title": "Java/Kotlin Full-Stack Entwickler (m/w/d)"
    },
    {
      "company": "Finanz Informatik GmbH & Co. KG",
      "dateUpdated": "2026-01-03T09:19:07Z",
      "employmentType": "Full-time",
      "id": "bXVlbnN0ZXItc29mdHdhcmV...",
      "image": "https://www.xing.com/imagecache/public/...",
      "location": "Münster",
      "salary": { "currency": "EUR", "maximum": 73500, "minimum": 49500 },
      "title": "Softwareentwickler (m/w/d) im Umfeld Nachwuchskunden"
    },
    {
      "company": "Finanz Informatik GmbH & Co. KG",
      "dateUpdated": "2026-01-03T09:19:06Z",
      "employmentType": "Full-time",
      "id": "bXVlbnN0ZXItamF2YS1zb2...",
      "image": "https://www.xing.com/imagecache/public/...",
      "location": "Münster",
      "salary": { "currency": "EUR", "maximum": 77500, "minimum": 49000 },
      "title": "Java Softwareentwickler (m/w/d)"
    },
    {
      "company": "Coperitus GmbH",
      "dateUpdated": "2026-01-03T09:25:04Z",
      "employmentType": "Full-time",
      "id": "Y29idXJnLXNvZnR3YXJlZW50d2lja2xlci1...",
      "image": "https://www.xing.com/assets/companies/img/default-logo_96x96.png",
      "location": "Coburg",
      "salary": { "currency": "EUR", "maximum": 65500, "minimum": 49500 },
      "title": "Softwareentwickler Java / Full-Stack Softwareentwickler Java / Softwarearchitekt (m/w/d)"
    }
  ],
  "meta": {
    "position": 0,
    "count": 4,
    "nextToken": "dD0xO3E9a290bGluO2w9O2RwPWRheTtldD07Y2w9O3JvPTttcz0w"
  },
  "_links": {
    "self": "/v2/xing/search?query=kotlin&datePosted=day",
    "next": "/v2/xing/search?token=dD0xO3E9a290bGluO2w9O2RwPWRheTtldD07Y2w9O3JvPTttcz0w"
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```

### Pagination

To get the next batch of results the `meta.nextToken` from the response can be used.
For how the request should look, the `_links.next` gives an example.

Generally the other URL-parameters can be left out if the `token` is set, but it will work even when the other
parameters are present.

#### nextToken example from response:

```json
{
  "data": [],
  "meta": {
    "nextToken": "dG9rZW49ODY5ODU..."
  },
  "_links": {
    "next": "/v2/xing/search?token=dG9rZW49ODY5ODU..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}
```

#### token example request:

`/v2/xing/search?token=dG9rZW49ODY5ODU...`



### 4.2 Get Xing job details

Get job details by its ID, use the `/v2/xing/search` endpoint to search for jobs and get valid IDs.

**URL:** `/v2/xing/get`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| id | string | - | **Required**<br>ID of the job, to get allowed values, use the `/v2/xing/search` endpoint. | true |  |


#### Request example

```
/v2/xing/get?id=MTEyNDYwODI1Mi5SZXRybw==
```

#### Example response

```json
{
  "data": {
    "applyUrl": "https://www.it-jobs.de/_sde-72645/...",
    "benefits": "",
    "company": "Coperitus GmbH",
    "country": "Germany",
    "countryCode": "DE",
    "dateUpdated": "2026-01-03T09:25:04Z",
    "description": "Coperitus - Unternehmen, Team und Karrieremöglichkeiten...",
    "employmentType": "EmploymentType:FULL_TIME.ef2fe9",
    "id": "Y29idXJnLXNvZnR3YXJ...",
    "location": "Coburg",
    "remoteOptions": ["PARTLY_REMOTE"],
    "responsibility": "",
    "salary": { "currency": "EUR", "maximum": 65500, "minimum": 49500 },
    "skills": "",
    "title": "Softwareentwickler Java / Full-Stack Softwareentwickler Java / Softwarearchitekt (m/w/d)"
  },
  "_links": {
    "self": "/v2/xing/get?id=Y29idXJnLXNvZnR3YXJ..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```


## 5 Job search LinkedIn

### 5.1 Search LinkedIn jobs

Get a list of jobs, use the `/v2/linkedin/get` for full details on a specific job.

**URL:** `/v2/linkedin/search`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Optional**<br>Keywords, job-title, company-name, position or any other relevant search-query. | false | java |
| geoId | string | - | **Optional**<br>ID of a specific location to get exact results within given location. Use `Search and list Geo IDs` endpoint for valid IDs. Will be empty by default, and override the location if set.<br>**Allowed format**<br>^\d+$ | false |  |
| organizationIds | string | - | **Optional**<br>Semicolon-seperated IDs of organizations like companies and schools the job-postings should be from, use the `Search and list organization IDs` endpoint for valid IDs. Will return everything by default.<br>**Allowed format**<br>^\d+(;\d+)*;?$ | false | 1441 |
| location | string | - | **Optional**<br>Location of the job offer, like country or city. Will be `Worldwide` if empty. | false | Worldwide |
| datePosted | string | month, week or day | **Optional**<br>The maximum age of when a result was added to LinkedIn, will return everything by default.<br>**Allowed values**<br>month, week or day | false | month |
| employmentTypes | string | contractor, fulltime, parttime, intern or temporary | **Optional**<br>Filter by job-types, like fulltime, contractor, etc. Multiple values are possible and need to be separated by semicolon (;). Will return everything by default.<br>**Allowed values**<br>contractor, fulltime, parttime, intern or temporary separated by a semicolon (;) | false | contractor;fulltime;parttime;intern;temporary |
| experienceLevels | string | intern, entry, associate, midSenior or director | **Optional**<br>Filter by experience-levels, like intern, director, etc. Multiple values are possible and need to be separated by semicolon (;). Will return everything by default.<br>**Allowed values**<br>intern, entry, associate, midSenior or director separated by a semicolon (;) | false | intern;entry;associate;midSenior;director |
| workplaceTypes | string | remote, hybrid or onSite | **Optional**<br>Filter by workplace-types, like remote, hybrid, etc. Multiple values are possible and need to be separated by semicolon (;). Will return everything by default.<br>**Allowed values**<br>remote, hybrid or onSite separated by a semicolon (;) | false | remote;hybrid;onSite |
| token | string | - | **Optional**<br>Pagination token from previous response as the `meta.nextToken` to get the next batch of results. | false |  |


#### Request example

```
/v2/linkedin/search?query=web&location=Switzerland&datePosted=month&jobTypes=contractor;fulltime;parttime;intern;temporary&experienceLevels=intern;entry;associate;midSenior;director&workplaceTypes=remote;hybrid;onSite
```

#### Example response

```json
{
  "data": [
    {
      "companyName": "Netflix",
      "datePosted": "2025-12-18",
      "id": "4344905017",
      "linkedinCompanyName": "netflix",
      "linkedinUrl": "https://www.linkedin.com/jobs/view/hr-coordinator-netflix-animation-studios-at-netflix-4344905017",
      "location": "Burbank, CA",
      "postedTimeAgo": "2 weeks ago",
      "title": "HR Coordinator - Netflix Animation Studios"
    },
    {
      "companyName": "Prospect Equities®",
      "datePosted": "2025-12-10",
      "id": "4342895176",
      "linkedinCompanyName": "prospect-equities-",
      "linkedinUrl": "https://www.linkedin.com/jobs/view/front-end-developer-intern-at-prospect-equities%C2%AE-4342895176",
      "location": "Chicago, IL",
      "postedTimeAgo": "3 weeks ago",
      "title": "Front-End Developer Intern"
    },
    {
      "companyName": "LinkedIn",
      "datePosted": "2025-12-17",
      "id": "4344456572",
      "linkedinCompanyName": "linkedin",
      "linkedinUrl": "https://www.linkedin.com/jobs/view/software-engineer-frontend-at-linkedin-4344456572",
      "location": "Mountain View, CA",
      "postedTimeAgo": "2 weeks ago",
      "title": "Software Engineer - Frontend"
    },
    {
      "companyName": "Notion",
      "datePosted": "2025-12-19",
      "id": "4334367155",
      "linkedinCompanyName": "notionhq",
      "linkedinUrl": "https://www.linkedin.com/jobs/view/software-engineer-fullstack-early-career-at-notion-4334367155",
      "location": "New York, NY",
      "postedTimeAgo": "2 weeks ago",
      "title": "Software Engineer, Fullstack, Early Career"
    }
  ],
  "meta": {
    "position": 0,
    "count": 10,
    "nextToken": "dD0xMDtxPXJlYW..."
  },
  "_links": {
    "self": "/v2/linkedin/search?query=react",
    "next": "/v2/linkedin/search?token=dD0xMDtxPXJlYW..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```

### Pagination

To get the next batch of results the `meta.nextToken` from the response can be used.
For how the request should look, the `_links.next` gives an example.

Generally the other URL-parameters can be left out if the `token` is set, but it will work even when the other
parameters are present.

#### nextToken example from response:

```json
{
  "data": [],
  "meta": {
    "nextToken": "dG9rZW49ODY5ODU..."
  },
  "_links": {
    "next": "/v2/linkedin/search?token=dG9rZW49ODY5ODU..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}
```

#### token example request:

`/v2/linkedin/search?token=dG9rZW49ODY5ODU...`



### 5.2 Get LinkedIn job details

Get job details by its ID, use the `/v2/linkedin/search` endpoint to search for jobs.

**URL:** `/v2/linkedin/get`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| id | string | - | **Required**<br>ID of the job, to get allowed values, use the `search` endpoint.<br>**Allowed format**<br>^\d+$ | true |  |


#### Request example

```
/v2/linkedin/get?id=4175032607
```

#### Example response

```json
{
  "data": {
    "acceptingApplications": true,
    "applicants": 200,
    "companyName": "Netflix",
    "description": "Netflix Animation Studios is on a mission...",
    "employmentType": "Full-time",
    "id": "4344905017",
    "industries": "Entertainment Providers",
    "jobFunction": "Other",
    "linkedinCompanyName": "netflix",
    "linkedinUrl": "https://www.linkedin.com/jobs/view/hr-coordinator-netflix-animation-studios-at-netflix-4344905017",
    "location": "Burbank, CA",
    "postedTimeAgo": "2 weeks ago",
    "seniorityLevel": "Not Applicable",
    "title": "HR Coordinator - Netflix Animation Studios"
  },
  "_links": { "self": "/v2/linkedin/get?id=4344905017" },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```


### 5.3 Search and list organization IDs

Get a list of organization IDs, use the IDs in the organizationIds in `/v2/linkedin/search` to filter by companies or schools.

**URL:** `/v2/linkedin/organizations`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Required**<br>Organization name or query, can be companies or schools, etc. | true | google |


#### Request example

```
/v2/linkedin/organizations?query=google
```

#### Example response

```json
{
  "data": [
    { "displayName": "Google", "id": 1441 },
    { "displayName": "Google DeepMind", "id": 1594050 },
    { "displayName": "Google Operations Center", "id": 14547137 },
    { "displayName": "Google Fiber", "id": 2171947 },
    { "displayName": "Google for Startups", "id": 18336369 },
    { "displayName": "Google Developers Group", "id": 11162656 },
    { "displayName": "Mandiant (part of Google Cloud)", "id": 28103 },
    { "displayName": "Google Cloud Security", "id": 18451491 },
    { "displayName": "Google Summer of Code", "id": 19184331 },
    { "displayName": "Google Cloud Skills Boost", "id": 98808973 }
  ],
  "meta": { "count": 10 },
  "_links": { "self": "/v2/linkedin/organizations?query=google" },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```


### 5.4 Search and list Geo IDs

Get a list of Geo IDs, use the ID in the geoId in `/v2/linkedin/search` to get exact locations.

**URL:** `/v2/linkedin/geo`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Required**<br>Locations, such as city, village, region, district or area, etc. | true | basel |


#### Request example

```
/v2/linkedin/geo?query=basel
```

#### Example response

```json
{
    "data": [
        {
            "displayName": "Zürich Metropolitan Area",
            "id": 90009888
        },
        {
            "displayName": "Zurich, Switzerland",
            "id": 102436504
        },
        {
            "displayName": "Zurich, Zurich, Switzerland",
            "id": 107814425
        },
        {
            "displayName": "8030, Zurich, Zurich, Switzerland",
            "id": 116492306
        },
        {
            "displayName": "Winterthur, Zurich, Switzerland",
            "id": 100371585
        },
        {
            "displayName": "Bülach, Zurich, Switzerland",
            "id": 105226086
        },
        {
            "displayName": "Uster, Zurich, Switzerland",
            "id": 104700579
        },
        {
            "displayName": "8001, Zurich, Zurich, Switzerland",
            "id": 105827409
        },
        {
            "displayName": "8004, Zurich, Zurich, Switzerland",
            "id": 104514624
        },
        {
            "displayName": "8050, Zurich, Zurich, Switzerland",
            "id": 103445908
        }
    ],
    "meta": {
        "count": 10
    },
    "_links": {
        "self": "/v1/jobs/geo?query=z%C3%BCrich"
    },
    "errors": [],
    "warnings": [],
    "hasError": false,
    "hasWarning": false
}

```


## 6 Salary range

### 6.1 Get job titles

Find job titles from your query to use in `/v2/salary/range`.

**URL:** `/v2/salary/titles`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Required**<br>Search query for valid job titles. | true | programming |
| countryCode | string | - | **Required**<br>Parameter to get the titles for the required county.<br>**Allowed format**<br>^[A-Za-z]{2}$ | true | de |


#### Request example

```
/v2/salary/titles?query=programming&countryCode=de
```

#### Example response

```json
{
  "data": {
    "jobTitles": [
      { "count": 31, "jobTitle": "software engineer" },
      { "count": 19, "jobTitle": "full stack developer" },
      { "count": 15, "jobTitle": "machine learning engineer" },
      { "count": 14, "jobTitle": "senior software engineer" },
      { "count": 13, "jobTitle": "data scientist" },
      { "count": 9, "jobTitle": "data engineer" },
      { "count": 9, "jobTitle": "r&d engineer" },
      { "count": 8, "jobTitle": "back end developer" },
      { "count": 8, "jobTitle": "senior engineer" },
      { "count": 7, "jobTitle": "ai developer" },
      { "count": 6, "jobTitle": "automation engineer" },
      { "count": 5, "jobTitle": "application developer" },
      { "count": 5, "jobTitle": "computer vision engineer" },
      { "count": 5, "jobTitle": "model" },
      { "count": 5, "jobTitle": "physicist" },
      { "count": 5, "jobTitle": "quantitative analyst" },
      { "count": 5, "jobTitle": "research engineer" },
      { "count": 5, "jobTitle": "research intern" },
      { "count": 5, "jobTitle": "senior java developer" },
      { "count": 5, "jobTitle": "student researcher" },
      { "count": 4, "jobTitle": "devops engineer" },
      { "count": 4, "jobTitle": "electronics engineer" },
      { "count": 4, "jobTitle": "engineer" },
      { "count": 4, "jobTitle": "infrastructure engineer" },
      { "count": 4, "jobTitle": "senior research engineer" }
    ]
  },
  "meta": { "count": 25 },
  "_links": { "self": "/v2/salary/titles?query=programming&countryCode=ch" },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```


### 6.2 Get job salaries

Get salary ranges for jobs, use `/v2/salary/titles` to get a list of valid job titles.

**URL:** `/v2/salary/range`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Required**<br>Job title, valid titles can be found with the `job title search` endpoint. | true | developer |
| countryCode | string | - | **Required**<br>Parameter to get the titles for the required county.<br>**Allowed format**<br>^[A-Za-z]{2}$ | true | de |


#### Request example

```
/v2/salary/range?query=developer&countryCode=de
```

#### Example response

```json
{
  "data": {
    "country": "Switzerland",
    "countryCode": "CH",
    "currency": "CHF",
    "dailySalary": {
      "max": 1006.060859127188,
      "mean": 849.55082984955,
      "median": 841.320182765177,
      "min": 703.555499159465
    },
    "hourlySalary": {
      "max": 81.7029013044972,
      "mean": 68.9926130955627,
      "median": 68.3241965278114,
      "min": 57.1362308637385
    },
    "lastUpdatedTimestamp": 1761956344,
    "monthlySalary": {
      "max": 9668.88383959108,
      "mean": 8164.72305340431,
      "median": 8085.62130736033,
      "min": 6761.61519888569
    },
    "weeklySalary": {
      "max": 2498.644050376289,
      "mean": 2109.937094995819,
      "median": 2089.495531067015,
      "min": 1747.344354107386
    },
    "yearlySalary": {
      "max": 136562.9666689806,
      "mean": 115318.253968254,
      "median": 114201.0237597132,
      "min": 95500.8092302153
    }
  },
  "_links": {
    "self": "/v2/salary/range?query=full%20stack%20developer&countryCode=ch"
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```


## 7 Job search Bing

### 7.1 Search Bing jobs

Get a list of jobs, use the `/v2/bing/get` for more information on a specific job.

**URL:** `/v2/bing/search`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| query | string | - | **Optional**<br>Keywords, job-title, company-name, position or any other relevant search-query. | false | Java |
| location | string | - | **Required if token is not set**<br>Location of the job offer, like country or city in any combination. | true | United states |
| datePosted | string | week, day or empty | **Optional**<br>The maximum age of when a result was added to Bing, will return everything by default.<br>**Allowed values**<br>week, day or empty | false | week |
| employmentTypes | string | contractor, fulltime, parttime or temporary | **Optional**<br>Filter by job-types, like fulltime, contractor, etc. Multiple values are possible and need to be separated by semicolon (;). Will return everything if not set.<br>**Allowed values**<br>contractor, fulltime, parttime or temporary separated by a semicolon (;) | false | contractor;fulltime;parttime;temporary |
| remoteOnly | boolean | true or false | **Optional**<br>Boolean to get only remote-jobs, will default to `false` if not set.<br>**Allowed values**<br>true or false | false | false |
| token | string | - | **Optional**<br>Pagination token from previous response as the `meta.nextToken` to get the next batch of results. | false |  |


#### Request example

```
/v2/bing/search?location=zurich&query=java&datePosted=day
```

#### Example response

```json
{
  "data": [
    {
      "company": "ETHjuniors",
      "employmentType": "Full-time",
      "id": "LTg3NDcyOTQ2Mi5SZXRybw==",
      "image": "https://th.bing.com/th/id/OJA.-1678676695NS?w=24&h=24&o=6&pid=JobAns",
      "jobProvider": "Jobrapido",
      "location": "Zug, ZG",
      "postedTimeAgo": "6 November",
      "title": "Flutter Developer"
    },
    {
      "company": "ETHjuniors",
      "employmentType": "",
      "id": "LTE0OTkxMjc1MDUuUmV0cm8=",
      "image": "https://th.bing.com/th/id/OJA.-1678676695NS?w=24&h=24&o=6&pid=JobAns",
      "jobProvider": "Bebee::Jobrapido",
      "location": "Zug, ZG",
      "postedTimeAgo": "6 November",
      "title": "Flutter Developer"
    },
    {
      "company": "Circleup",
      "employmentType": "Full-time",
      "id": "NzMzOTA3MzkyLlJldHJv",
      "image": "",
      "jobProvider": "Jobrapido",
      "location": "Bern, BE",
      "postedTimeAgo": "17 October",
      "title": "Lead Full-Stack SW Engineer & Partner (Base Salary & Equity) - (Django & Flutter/React)"
    },
    {
      "company": "Pixel Plus AG",
      "employmentType": "",
      "id": "NjY1NTMzMDQzLlJldHJv",
      "image": "https://th.bing.com/th/id/OJA.1654796514NS?w=24&h=24&o=6&pid=JobAns",
      "jobProvider": "Bebee",
      "location": "ZH",
      "postedTimeAgo": "1 day ago",
      "title": "Flutter Developer For Finance App"
    }
  ],
  "meta": {
    "position": 0,
    "count": 18,
    "nextToken": "dD0yNDhDMkM1OTc.."
  },
  "_links": {
    "self": "/v2/bing/search?location=switzerland&query=flutter",
    "next": "/v2/bing/search?token=dD0yNDhDMkM1OTc.."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```

### Pagination

To get the next batch of results the `meta.nextToken` from the response can be used.
For how the request should look, the `_links.next` gives an example.

Generally the other URL-parameters can be left out if the `token` is set, but it will work even when the other
parameters are present.

#### nextToken example from response:

```json
{
  "data": [],
  "meta": {
    "nextToken": "dG9rZW49ODY5ODU..."
  },
  "_links": {
    "next": "/v2/bing/search?token=dG9rZW49ODY5ODU..."
  },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}
```

#### token example request:

`/v2/bing/search?token=dG9rZW49ODY5ODU...`



### 7.2 Get Bing job details

Get job details by its ID, use the `/v2/bing/search` endpoint to search for jobs and get valid IDs.

**URL:** `/v2/bing/get`

#### Request parameters

| key | type | allowedValues | description | isRequired | example |
| --- | ---| --- | --- | --- | --- |
| id | string | - | **Required**<br>ID of the job, to get allowed values, use the `/v2/bing/search` endpoint. | true |  |


#### Request example

```
/v2/bing/get?id=MTEyNDYwODI1Mi5SZXRybw==
```

#### Example response

```json
{
  "data": {
    "applyUrl": "https://ch.linkedin.com/jobs/view/senior-mobile-software-engineer-–-fokus-flutter-und-android-at-ti-m-4268105808?trk=bingjobs",
    "companyName": "ti&m",
    "description": "Job description Werde Teil unserer Organisation...",
    "descriptionHtml": "<div class=\"jbpnl_descrt_label\"><h3>Job description</h3></div><div aria-label=\"Job description\" class=\"jbpnl_description jb_selectable\" role=\"region\" tabindex=\"0\"><em>Werde Teil unserer Organisation...",
    "employmentType": "Part-time",
    "id": "LTE0OTY4MTM0NDIuUmV0cm8=",
    "location": "Zürich, ZH",
    "postedTimeAgo": "15 July",
    "title": "Senior Mobile Software Engineer – Fokus Flutter Und Android"
  },
  "_links": { "self": "/v2/bing/get?id=LTE0OTY4MTM0NDIuUmV0cm8=" },
  "errors": [],
  "warnings": [],
  "hasError": false,
  "hasWarning": false
}

```




## 8 Errors and warnings

There are two types of possible issues, either you have an error, then nothing will be returned, except the error, or
you have warnings then the result will be returned, but also some warnings will be set.

The fields **hasError** and **hasWarning** in the response indicate whether the response contains errors or warnings:

- **hasError**: This field is `true` if the response contains any errors. If set to `false`, the response has no errors.
- **hasWarning**: This field is `true` if the response contains any warnings. If set to `false`, the response has no
  warnings.

### 8.1 Errors

#### Common error Codes

| code | error                    | message                                                                   | description                                                          |
|------|--------------------------|---------------------------------------------------------------------------|----------------------------------------------------------------------|
| 400  | MISSING_PARAMETER        | 400: Required parameter '...' is missing.                                 | A mandatory URL-parameter is missing.                                |
| 400  | MISSING_OR_PARAMETER     | 400: Either parameter '...' or parameter '...' must to be set.            | One of two URL-parameters must be set, but both are missing.         |
| 400  | INVALID_PARAMETER        | 400: Parameter '...' contains an invalid value, valid values are ...      | An invalid value has been set for an URL-parameter.                  |
| 400  | INVALID_PARAMETER_FORMAT | 400: The value of parameter '...' does not match the expected format: ... | The format of the URL-parameter is not valid, or has the wrong type. |
| 504  | PROXY_TIMEOUT            | 504: Proxy timed out, please try again.                                   | The proxy service timed-out, this usually works again after a retry. |
| 503  | SERVICE_UNAVAILABLE      | 503: The source is temporarily unavailable, please try again later.       | The data source returned a server error, try again later.            |
| 500  | UNEXPECTED_EXCEPTION     | 500: An unexpected error occurred.                                        | Something happened that was not planned for.                         |

#### Error response example

```json
{
  "data": [],
  "meta": {},
  "_links": {},
  "errors": [
    {
      "code": 400,
      "error": "MISSING_OR_PARAMETER",
      "message": "400: Either parameter 'countryCode' or parameter 'token' must to be set.",
      "field": "countryCode OR token"
    },
    {
      "code": 400,
      "error": "MISSING_OR_PARAMETER",
      "message": "400: Either parameter 'query' or parameter 'token' must to be set.",
      "field": "query OR token"
    }
  ],
  "warnings": [],
  "hasError": true,
  "hasWarning": false
}
```

### 8.2 Warnings

#### Common warning Codes

| code | error                     | message                                          | description                                                                                                   |
|------|---------------------------|--------------------------------------------------|---------------------------------------------------------------------------------------------------------------|
| 200  | UNKNOWN_PARAMETER         | 200: Parameter '...' is unknown and was ignored. | A unknown URL-parameter has been set, it will be ignored and the endpoint will return the result as expected. |
| 200  | NOT_RECOMMENDED_PARAMETER | 200: Parameter '...' is not recommended.         | A not recommended URL-parameter has been set, this message will also include a better approach.               |

#### Warning response example

```json
{
  "data": [],
  "meta": {},
  "_links": {},
  "errors": [],
  "warnings": [
    {
      "code": 200,
      "error": "UNKNOWN_PARAMETER",
      "message": "200: Parameter 'invalidParam' is unknown and was ignored.",
      "field": "invalidParam"
    }
  ],
  "hasError": false,
  "hasWarning": true
}
```