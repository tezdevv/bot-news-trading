const TelegramBot = require("node-telegram-bot-api");

const token = "7004494058:AAGoGgRy6n2BrEWVFs5reLbK6Fi1Xg58FsU";
const options = {
    polling: true
}

const zaubot = new TelegramBot(token, options);

const prefix = "."

const sayHi = new RegExp(`^${prefix}halo$`)
const sinyal = new RegExp(`^${prefix}sinyal$`)

zaubot.onText(sayHi, (callback) => {
    zaubot.sendMessage(callback.from.id, "Halo Juga !")
})

zaubot.onText(sinyal, async(callback) => {
    const SINYAL_TRADING = "https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=IBM&interval=5min&apikey=YOUR_API_KEY"

    const apiCall = await fetch(SINYAL_TRADING)
    const jsonData = await apiCall.json()

    const Interval = jsonData["Meta Data"]["1. Information"]
    const LastRefreshed = jsonData["Meta Data"]["3. Last Refreshed"]

    console.log(jsonData["Time Series (5min)"][LastRefreshed])
    const TimeSeries = jsonData["Time Series (5min)"][LastRefreshed];

    const resultText = `
    Information : ${jsonData["Meta Data"]["1. Information"]}
    Symbol : ${jsonData["Meta Data"]["2. Symbol"]}
    Last Refreshed : ${LastRefreshed}
    Interval : ${jsonData["Meta Data"]["4. Interval"]}
    Output Size : ${jsonData["Meta Data"]["5. Output Size"]}
    Time Zone : ${jsonData["Meta Data"]["6. Time Zone"]}

    Open : ${TimeSeries["1. open"]}
    High : ${TimeSeries["2. high"]}
    Low : ${TimeSeries["3. low"]}
    Close : ${TimeSeries["4. close"]}
    Volume : ${TimeSeries["5. volume"]}

    `
    //console.log(Interval)

    zaubot.sendMessage(callback.from.id, resultText)
})