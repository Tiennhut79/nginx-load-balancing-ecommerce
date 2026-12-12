# TECHSTORE - Nginx Load Balancing

A demonstration e-commerce website served by two Apache2 backend servers and distributed through an Nginx reverse proxy/load balancer.

## Topology

| VM | Role | IP address |
|---|---|---|
| Master | Nginx load balancer | 192.168.100.200 |
| Worker01 | Apache2 backend | 192.168.100.101 |
| Worker02 | Apache2 backend | 192.168.100.103 |

Nginx distributes requests across the two upstream servers using its default Round Robin method.

## Repository structure

- Website HTML pages and `assets/`: static TECHSTORE front end.
- `nginx/techstore-load-balancer.conf`: Nginx upstream and reverse-proxy configuration.
- `docs/deployment-and-testing.md`: VM setup, deployment, functional tests, failover test, and performance test.

## Quick access

After configuring the three VMs, open `http://192.168.100.200` from a machine that can reach the Master VM.

See [deployment and testing guide](docs/deployment-and-testing.md) for commands and test details.

## Project scope

This is an educational load-balancing demonstration. The website is a static front end; it does not include a production payment gateway or shared application database.
