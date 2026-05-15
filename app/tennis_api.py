import requests

url = "https://v1.tennis.api-sports.io/fixtures"

querystring = {
    "date": "2026-05-14"
}

headers = {
    "x-apisports-key": "cc7dc248e4e371bb58e126e2beaa5050de4f0fc1ddc04ec1408bc1f95d1f3be0"
}

response = requests.get(url, headers=headers, params=querystring)

print(response.json())