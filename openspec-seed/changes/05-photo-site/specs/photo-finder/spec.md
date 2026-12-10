## ADDED Requirements

### Requirement: Find your photo without a backend
/photos/found SHALL filter a build-time photos.json ({id, series, src, date, place, tags}) by date and/or place in the browser, show matches with a Download button and an "Ask me to take it down" mailto to maiiagareeva@gmail.com whose subject contains the photo id.

#### Scenario: Match
- **WHEN** a visitor enters a date and place that match a photo
- **THEN** that photo is listed with Download and take-down links

#### Scenario: No match
- **WHEN** nothing matches
- **THEN** "Nothing yet for that date and place. Write to me." shows with a mailto link

### Requirement: Search from the photo home band
Submitting the black band form on /photos SHALL open /photos/found with the date and place prefilled from the query string.

#### Scenario: Prefill
- **WHEN** the visitor submits the band form
- **THEN** /photos/found?date=…&place=… opens with the fields filled and results shown
