# TECHSTORE Nginx Load Balancing - Deployment and Testing

## 1. Virtual machine topology

| Machine | Role | Address |
|---|---|---|
| Master | Nginx reverse proxy / load balancer | 192.168.100.200 |
| Worker01 | Apache2 backend web server | 192.168.100.101 |
| Worker02 | Apache2 backend web server | 192.168.100.103 |

All three machines must be able to communicate over the same VirtualBox host-only network.

## 2. Backend setup

Run on both Worker01 and Worker02:

```bash
sudo apt update
sudo apt install apache2 -y
sudo systemctl enable --now apache2
```

Deploy the website files from the repository root to Apache's document root on each Worker:

```bash
sudo rsync -av --exclude='.git/' --exclude='README.md' --exclude='docs/' --exclude='nginx/' ./ /var/www/html/
sudo chown -R www-data:www-data /var/www/html
sudo systemctl restart apache2
```

For a simple backend identity test, create a different file on each Worker:

Worker01:
```bash
echo 'WEBSITE WORKER01' | sudo tee /var/www/html/server.txt
```

Worker02:
```bash
echo 'WEBSITE WORKER02' | sudo tee /var/www/html/server.txt
```

## 3. Nginx load balancer setup

Run on Master:

```bash
sudo apt update
sudo apt install nginx -y
sudo cp nginx/techstore-load-balancer.conf /etc/nginx/conf.d/techstore-load-balancer.conf
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl enable --now nginx
sudo systemctl reload nginx
```

The upstream contains two backend servers and no explicit balancing directive. Nginx therefore uses Round Robin by default.

## 4. Functional tests

From Master, verify each backend directly:

```bash
curl http://192.168.100.101/server.txt
curl http://192.168.100.103/server.txt
```

Verify that Nginx distributes requests:

```bash
for i in {1..10}; do curl -s http://127.0.0.1/server.txt; done
```

Expected output alternates between WEBSITE WORKER01 and WEBSITE WORKER02 (assuming both backends are healthy and no other traffic affects the sequence).

Verify the website through Nginx:

```bash
curl http://127.0.0.1/
```

From the Windows host browser, open:

```text
http://192.168.100.200
```

## 5. Failover test

Stop Apache on Worker01:

```bash
sudo systemctl stop apache2
```

On Master, send repeated requests:

```bash
for i in {1..10}; do curl -sS --max-time 5 http://127.0.0.1/server.txt; done
```

Check that requests are served by the remaining healthy backend. Nginx passive health checks and retry behavior depend on the upstream failure and proxy settings; inspect actual output rather than assuming every failure mode is instantaneous.

Restore Worker01 afterwards:

```bash
sudo systemctl start apache2
sudo systemctl status apache2
```

## 6. Performance test

Run on Master (the machine running Nginx):

```bash
sudo apt install apache2-utils -y
ab -n 1000 -c 50 http://127.0.0.1/
```

Definitions:
- `-n 1000`: total number of HTTP requests.
- `-c 50`: concurrency level of 50 requests.

Record these values from the ApacheBench output:
- Requests per second
- Time per request
- Failed requests

### Recorded test run

| Metric | Observed result |
|---|---:|
| Requests | 1,000 |
| Concurrency | 50 |
| Complete requests | 1,000 |
| Failed requests | 0 |
| Requests per second | 74.87 requests/second |
| Time per request | 667.859 ms |
| Time taken for tests | 13.357 seconds |

These values describe one test run in the stated VM environment; they are not a guaranteed capacity or production benchmark.

## 7. Notes and limitations

- The website is a static front-end demonstration. Cart/order state stored in browser LocalStorage is local to each browser and is not a shared database.
- The ApacheBench test measures the request path through Nginx and the backend together; it does not isolate Nginx performance or prove an equal split under benchmark load.
- Keep the actual VM addresses consistent with the Nginx upstream configuration.
