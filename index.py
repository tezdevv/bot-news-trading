import matplotlib.pyplot as plt

# Data dari Alpha Vantage (contoh)
alpha_vantage_data = {
    "Meta Data": {
        "1. Information": "Intraday (5min) open, high, low, close prices and volume",
        "2. Symbol": "IBM",
        "3. Last Refreshed": "2024-02-26 16:00:00",
        # Data lainnya...
    },
    "Time Series (5min)": {
        "2024-02-26 16:00:00": {
            "1. open": "142.8500",
            "2. high": "142.9200",
            "3. low": "142.7900",
            "4. close": "142.8900",
            "5. volume": "12345"
        },
        # Data lainnya...
    }
}

# Mengambil data harga saham dari Alpha Vantage
time_series = alpha_vantage_data["Time Series (5min)"]
timestamps = list(time_series.keys())
closing_prices = [float(data["4. close"]) for data in time_series.values()]

# Membuat plot menggunakan Matplotlib
plt.figure(figsize=(10, 6))
plt.plot(timestamps, closing_prices, marker='o', linestyle='-')
plt.title('Historical Stock Prices')
plt.xlabel('Timestamp')
plt.ylabel('Closing Price')
plt.xticks(rotation=45)
plt.tight_layout()
plt.grid(True)
plt.show()
