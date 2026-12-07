# DanielMouldLearningAngularF2

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.8.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## API

This app uses TheSportsDB, a free community-built sports database API. Instead of using hard-coded data, the app pulls real NBA team info (team name, location, year formed, and ID) to populate the team list, detail pages, and edit forms.

[Documentation](https://www.thesportsdb.com/documentation)

Example request: 
https://www.thesportsdb.com/api/v1/json/123/search_all_teams.php?l=NBA


### HttpClient
I chose option A (using HttpClient), mostly due to me having to make less changes in my code (don't get me wrong, it was still a lot).
What didn't need to change was my  add, edit, remove methods, I changed my id to take in string instead of a number, I also converted the API's data to fit my fields
I also set defaults for the value that the API doesn't provide (e.g ⇒ hasWonChampionship = false)

#### Data
My changes are only stored in the app’s memory, and nothing is sent to TheSportsDB API. When the page refreshes, it deletes the data and calls the api for the new unedited data, so the app loads the teams from the API again.

## Lazy Loading

### Before
Initial chunk files | Names         |  Raw size | Estimated transfer size
main-KLQ6P6LE.js    | main          | 320.87 kB |                84.92 kB
styles-5INURTSO.css | styles        |   0 bytes |                 0 bytes

                    | Initial total | 320.87 kB |                84.92 kB

### After
Initial chunk files | Names             |  Raw size | Estimated transfer size
chunk-LCPILUPD.js   | -                 | 179.68 kB |                52.78 kB
chunk-AQY34BDA.js   | -                 |  91.15 kB |                23.19 kB
main-AAETUDTC.js    | main              |   7.78 kB |                 2.54 kB
chunk-XIJSTCJS.js   | -                 | 250 bytes |               250 bytes
styles-5INURTSO.css | styles            |   0 bytes |                 0 bytes

                    | Initial total     | 278.86 kB |                78.76 kB

Lazy chunk files    | Names             |  Raw size | Estimated transfer size
chunk-3AMPQTNT.js   | basketball-form   |  43.90 kB |                 9.90 kB
chunk-XUUXOBHB.js   | basketball-detail |   1.13 kB |               584 bytes

After switching the Basketball detail page and the Basketball form to loadComponent, the build split them into their own lazy chunks, and the initial download dropped from 320 kB to 278 kB.

## Lifestyle
**Reading the id in the constructor:**
Putting this.basketballId() in the constructor threw error NG8118 because required inputs don't exist yet when it runs. That's why ngOnInit is needed. the ID only gets passed down after initialization.
It fired just from leaving the page

**What caused ngOnDestroy:**
It fired just from leaving the page. Turns out the router completely scraps the component when you navigate away and builds a brand-new one from scratch every time you come back.


## localStorage

I saved the teamIds and the edit lock settings because they are things the user sets, and they would be lost on refresh, while the team data comes from the API and can be fetched again.
passwords or login tokens are not stored, because any script on the page can read localStorage

## Angular Material
I chose the HEX color (#E8730C) because it matches my theme being about basketball. (Mostly because a basketball is orange)

| Component    | Where it's used                                                      |
|--------------|----------------------------------------------------------------------|
| Button       | In the Team card and detail page                                     |
| Card         | In the Team card component (basketball-list-item) on the list page   |
| Progress bar | In List page, shown while teams load from the API                    |
| Paginator    | List page, pages through the teams                                   |
| Dialog       | Confirm dialog that opens before a team is removed (from appConfirm) |
| Snack bar    | Messages after a team is added, edited, removed, saved or unsaved    |

I used the client-side pagination because TheSportsDB's team sends back all the teams at once and doesn't have a limit parameter, so i load the full list that is sent and then show the current page with 'computer()' that slices it.

### Desktop
![Desktop view with toolbar links](screenshots/desktop.png)

### Phone
![Phone view with menu button and sidenav](screenshots/phone.png)
