const express=require('express')
const dashboardController=require('../controllers/dashboardController')
const router=express.Router()

router.get('/getTotalWorldPopulation',dashboardController.getTotalWorldPopulation)

router.get('/getTop10MostPopulatedCountries',dashboardController.getTop10MostPopulatedCountries)

router.get('/getTop10LeastPopulatedCountries',dashboardController.getTop10LeastPopulatedCountries)

router.get('/getTotalNumberOfCountries',dashboardController.getTotalNumberOfCountries)

router.get('/getAveragePopulation',dashboardController.getAveragePopulation)

router.get('/getTotalPopulationByContinent',dashboardController.getTotalPopulationByContinent)

router.post('/getCountriesWithPopulationGreaterThanValue',dashboardController.getCountriesWithPopulationGreaterThanValue)

router.post('/getCountriesWithPopulationLessThanValue',dashboardController.getCountriesWithPopulationLessThanValue)

router.get('/getAllCountries',dashboardController.getAllCountries)

router.post('/getPopulationOfCountry',dashboardController.getPopulationOfCountry)

router.post('/getOfficialLanguageSpokenInCountry',dashboardController.getOfficialLanguageSpokenInCountry)

router.get('/getTotalNumberOfLanguage',dashboardController.getTotalNumberOfLanguage)

router.get('/getTop10MostSpokenLanguage',dashboardController.getTop10MostSpokenLanguage)

router.get('/getCountriesAndGDPPerCapita',dashboardController.getCountriesAndGDPPerCapita)

router.get('/getAVGLifeExpectancyOfCountry',dashboardController.getAVGLifeExpectancyOfCountry)

router.get('/getCountriesWithHighestLifeExpectancy',dashboardController.getCountriesWithHighestLifeExpectancy)

router.get('/getCountriesWithLowestLifeExpectancy',dashboardController.getCountriesWithLowestLifeExpectancy)

router.get('/getAllCities',dashboardController.getAllCities)

router.post('/getInfoAboutSpecificCity',dashboardController.getInfoAboutSpecificCity)

router.get('/get10LargestCitiesByPopulation',dashboardController.get10LargestCitiesByPopulation)

router.get('/getTotalNumberOfCities',dashboardController.getTotalNumberOfCities)

module.exports=router
