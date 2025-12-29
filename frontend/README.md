# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Architecture

The following sequence diagram shows the end-to-end workflow between the React frontend and the FastAPI backend for both Weather and Time features.

```mermaid
sequenceDiagram
    participant U as "User"
    participant FE as "React App (App.js)"
    participant BE as "FastAPI (api_server.py)"
    participant UT as "Utils (utils.py)"
    participant OW as "OpenWeather APIs"
    participant TZ as "pytz/Timezone DB"

    Note over U,FE: Weather flow
    U->>FE: Enter city and country
    FE->>BE: GET /weather/{city}?country={country}
    BE->>UT: get_weather_data(city, state, country)
    UT->>OW: Geocode city(+country) to lat/lon
    alt Coordinates found (strict match if country given)
        UT->>OW: Fetch weather by lat/lon (metric)
    else No country provided or geocode failed
        UT->>OW: Fallback fetch by q=city[,state,country]
    end
    OW-->>UT: JSON weather or error
    UT-->>BE: Normalized JSON or {error}
    BE-->>FE: 200 OK with data or {error}
    FE-->>U: Render city, description, temp, feels_like, humidity OR show error
    end

    rect rgb(245,245,245)
    Note over U,FE: Time flow
    U->>FE: Select timezone and click Get Time
    FE->>BE: GET /time/{timezone}
    BE->>UT: get_time_data(timezone)
    UT->>TZ: Resolve timezone and get now()
    TZ-->>UT: Current datetime
    UT-->>BE: {timezone, time, iso} or {error}
    BE-->>FE: 200 OK with time data
    FE-->>U: Render timezone, formatted time, ISO OR show error
    end

    Note over FE,BE: CORS enabled for localhost:3000 and 8000
    Note over UT,OW: Requires OPENWEATHER_API_KEY
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
