import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          usePopcorn: "usePopcorn",
          Found: "Found",
          results: "results",
          "Movies_you_watched": "Movies you watched recently",
          movies: "movies",
          Welcome: "Welcome to React and react-i18next"
        }
      },
      pt: {
        translation: {
          usePopcorn: "usePopcorn",
          Found: "Encontrado",
          results: "resultados",
          "Movies_you_watched": "Filmes que você assistiu recentemente",
          movies: "filmes",
          Welcome: "Bem-vindo ao React e react-i18next"
        }
      }
    },
    debug: true,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;


