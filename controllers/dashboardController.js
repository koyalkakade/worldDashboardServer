const connection = require('../config/db')
// const promiseConn = connection.promise();

function getTotalWorldPopulation(req, res) {
    try {
        const q1 = "select sum(Population) as totalPopulation from country"
        //  connection.execute(q1, (err, result) => {
        //     if (err) {
        //         console.log(err)
        //         return res.status(400).send({ msg: "database error" })
        //     } else {
        //         console.log(result[0])
        //         const tpoplation=1 // = result[0].totalPopulation

        //         return res.status(200).send({ tpoplation: tpoplation, success: true })

        //     }
        // })
        connection.query(q1, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error" });
            }
            else {
                // results is an array; the aggregate is in results[0].totalPopulation
                const total = results && results[0] && results[0].totalPopulation;
                const tpopulation = total === null ? 0 : Number(total);
                console.log(results[0])
                return res.status(200).send({ tpopulation, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//2
const getTop10MostPopulatedCountries = (req, res) => {
    try {
        const q2 = "select Name,Population from country order by population desc limit 10"
        connection.query(q2, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
                return res.status(200).send({ top10_most_populated_countries: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//3
const getTop10LeastPopulatedCountries = (req, res) => {
    try {
        const q3 = "select Name,Population from country order by population asc limit 10"
        connection.query(q3, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
                return res.status(200).send({ top10_least_populated_countries: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//4
const getTotalNumberOfCountries = (req, res) => {
    try {
        const q4 = "select count(*) as totalcountries from country"
        connection.query(q4, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
               // console.log(" total countries: ", results[0].totalcountries)
                return res.status(200).send({ total_countries: results[0].totalcountries, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//5
const getAveragePopulation = (req, res) => {
    try {
        const q5 = "select avg(Population) as avgPopulation from country"
        connection.query(q5, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                //console.log(" avg population: ", results[0].avgPopulation)
                return res.status(200).send({ avg_population: results[0].avgPopulation, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//6
const getTotalPopulationByContinent = (req, res) => {
    try {
        const q6 = "select Continent, sum(Population) as totalPopulation from country group by Continent"
        connection.query(q6, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                // const Continent = results.map((v) => v.Continent)
                // const totalPopulation = results.map((v) => v.totalPopulation)
                // console.log(" total population by continent: ", Continent, totalPopulation)
                return res.status(200).send({ result: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//7
const getCountriesWithPopulationGreaterThanValue = (req, res) => {
    try {
        //console.log(req.body)
        const pCount=req.body.popCount
        const q7 = "select Name,Population from country  where Population>? order by population desc"
        connection.query(q7,[pCount], (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
                return res.status(200).send({ greater_population: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//8
const getCountriesWithPopulationLessThanValue = (req, res) => {
    try {
         const poCount=req.body.popCount
        const q8 = "select Name,Population from country  where Population<? order by population asc"
        connection.query(q8,[poCount], (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
                return res.status(200).send({ less_population: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//9
const getAllCountries = (req, res) => {
    try {
        const q = "select distinct Name from country"
        connection.query(q, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                return res.status(200).send({ result: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

const getPopulationOfCountry = (req, res) => {
    try {
         const countryNm=req.body.countryNm
        const q9 = "select Name,Population from country  where Name=?"
        connection.query(q9,[countryNm], (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                // console.log(results[0].Name, ':', results[0].Population)
                return res.status(200).send({ population_country: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//10
const getOfficialLanguageSpokenInCountry = (req, res) => {
    try {
        const countryName = req.body.countryNm;
        const q10 = "select c.Name,cl.Language from countrylanguage cl join country c on cl.CountryCode=c.code where c.Name=? and cl.IsOfficial='T'"
        connection.query(q10,[countryName], (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error" ,success:false});
            } else {
                return res.status(200).send({ language_country: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//11
const getTotalNumberOfLanguage = (req, res) => {
    try {
        const q11 = "select count(distinct Language) as totalLanguages from countrylanguage"
        connection.query(q11, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                console.log('total lang: ', results[0].totalLanguages)
                return res.status(200).send({ total_language: results[0].totalLanguages, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//12
const getTop10MostSpokenLanguage = (req, res) => {
    try {
        const q12 = "select Language,count(*) as ContryCount from countrylanguage group by Language order by  ContryCount desc limit 10"
        connection.query(q12, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
                // const lang = results.map((v) => v.Language)
                // const countrycount = results.map((v) => v.ContryCount)
                // console.log(lang, " : ", countrycount)
                return res.status(200).send({ language_country: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//13
const getCountriesAndGDPPerCapita = (req, res) => {
    try {
        const q13 = "select Name,(GNP/Population) as GDPPerCapita from country order by GDPPerCapita desc"
        connection.query(q13, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
                return res.status(200).send({ result: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//14
const getAVGLifeExpectancyOfCountry = (req, res) => {
    try {
        const q14 = "select avg(LifeExpectancy) as avgLifeExpectancy from country"
        connection.query(q14, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                console.log(" avgLifeExpectancy: ", results[0].avgLifeExpectancy)
                return res.status(200).send({ avgLifeExpectancy: results[0].avgLifeExpectancy, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//15
const getCountriesWithHighestLifeExpectancy = (req, res) => {
    try {
       const q15 = "select Name,LifeExpectancy from country order by LifeExpectancy desc limit 10"
        connection.query(q15, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
                return res.status(200).send({ top10_highest_LifeExpectancy: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//16
const getCountriesWithLowestLifeExpectancy = (req, res) => {
    try {
         const q15 = "select Name,LifeExpectancy from country where LifeExpectancy is not null order by LifeExpectancy asc  limit 10"
        connection.query(q15, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
            //     const cname = results.map((v) => v.Name)
            //     const LifeExpectancy = results.map((v) => v.LifeExpectancy)
            //     console.log(" top10_lowest_LifeExpectancy: ", cname, LifeExpectancy)
                return res.status(200).send({ top10_lowest_LifeExpectancy: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//17
const getAllCities = (req, res) => {
    try {
        const q = "select distinct Name from city"
        connection.query(q, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                return res.status(200).send({ result: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

const getInfoAboutSpecificCity = (req, res) => {
    try {
        const cityname=req.body.city
         const q17 = "select * from city  where Name=?"
        connection.query(q17,[cityname], (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                console.log(results)
                return res.status(200).send({city: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//18
const get10LargestCitiesByPopulation = (req, res) => {
    try {
          const q18 = "select Name,Population from city order by population desc limit 10"
        connection.query(q18, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            } else {
                return res.status(200).send({ top10_largest_populated_cities: results, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

//19
const getTotalNumberOfCities = (req, res) => {
    try {
         const q17 = "select count(*) as totalcities from city"
        connection.query(q17, (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).send({ msg: "database error",success:false });
            }
            else {
                console.log('city count: ',results[0].totalcities)
                return res.status(200).send({cityCount: results[0].totalcities, success: true });
            }
        });
    }
    catch (error) {
        res.status(500).send({ msg: "server error",success:false })
    }
}

module.exports = {
    getTotalWorldPopulation,
    getTop10MostPopulatedCountries,
    getTop10LeastPopulatedCountries,
    getTotalNumberOfCountries,
    getAveragePopulation, getTotalPopulationByContinent,
    getCountriesWithPopulationGreaterThanValue,
    getCountriesWithPopulationLessThanValue,getAllCountries,
    getPopulationOfCountry,
    getOfficialLanguageSpokenInCountry,
    getTotalNumberOfLanguage,
    getTop10MostSpokenLanguage,
    getCountriesAndGDPPerCapita,
    getAVGLifeExpectancyOfCountry,
    getCountriesWithHighestLifeExpectancy,
    getCountriesWithLowestLifeExpectancy,getAllCities,
    getInfoAboutSpecificCity,
    get10LargestCitiesByPopulation, getTotalNumberOfCities
}