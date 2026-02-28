## VM Setup 

#### Pre-requisites
1. need to have a vm with public ip 
2. need to have a domain

install docker in vm

#### run following commands

```docker pull livekit/generate
docker run --rm -it -v$PWD:/output livekit/generate
```

it will ask few question 
,give the subdomain -> meet.domain.com
and -> livekit-turn.domain.com

It creates a folder with the name of domain you provided, containing the following files:

caddy.yaml
docker-compose.yaml
livekit.yaml
redis.conf
init_script.sh OR cloud_init.xxxx.yaml


now run the ` docker compose up -d ` it will start all services 

and make sure the reverse proxy is ther for the port 7880 for the subdomain
