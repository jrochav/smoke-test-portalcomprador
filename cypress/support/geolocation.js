export const MOCK_LATITUDE = -23.55052;
export const MOCK_LONGITUDE = -46.633308;

export const createGeolocationPosition = () => ({
  coords: {
    latitude: MOCK_LATITUDE,
    longitude: MOCK_LONGITUDE,
    accuracy: 100,
    altitude: null,
    altitudeAccuracy: null,
    heading: null,
    speed: null,
  },
  timestamp: Date.now(),
});

export const stubNavigatorGeolocation = (win) => {
  try {
    if (!win?.navigator || win.self !== win.top) {
      return;
    }

    if (!win.navigator.geolocation) {
      win.navigator.geolocation = {};
    }

    win.navigator.geolocation.getCurrentPosition = (success) => {
      if (typeof success === "function") {
        setTimeout(() => success(createGeolocationPosition()), 0);
      }
    };

    win.navigator.geolocation.watchPosition = (success) => {
      if (typeof success === "function") {
        setTimeout(() => success(createGeolocationPosition()), 0);
      }
      return 1;
    };

    win.navigator.geolocation.clearWatch = () => {};

    if (win.navigator.permissions?.query) {
      const originalQuery = win.navigator.permissions.query.bind(
        win.navigator.permissions
      );

      win.navigator.permissions.query = (parameters) => {
        if (parameters?.name === "geolocation") {
          return Promise.resolve({
            state: "granted",
            onchange: null,
          });
        }

        return originalQuery(parameters);
      };
    }
  } catch {
    // Ignora iframes cross-origin
  }
};

export const grantBrowserGeolocation = async () => {
  const origin = Cypress.config("baseUrl");

  try {
    await Cypress.automation("remote:debugger:protocol", {
      command: "Browser.grantPermissions",
      params: {
        origin,
        permissions: ["geolocation"],
      },
    });
  } catch {
    // Alguns browsers não suportam grantPermissions
  }

  await Cypress.automation("remote:debugger:protocol", {
    command: "Emulation.setGeolocationOverride",
    params: {
      latitude: MOCK_LATITUDE,
      longitude: MOCK_LONGITUDE,
      accuracy: 100,
    },
  });
};
