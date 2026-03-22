nginx.conf :
  /etc/nginx/nginx.conf

## Nginx.conf without ssl (http unsecure )

```
# Number of worker processes to spawn (set to 'auto' to match CPU cores)
worker_processes 1;

events {
    # Max simultaneous connections per worker process
    worker_connections 1024;
}

http {
    # Load MIME type mappings (e.g., .html → text/html, .js → application/javascript)
    include mime.types;

    # Define a group of backend servers to load balance across
    upstream nodejs_cluster {
        # Load balancing method: route new requests to the server with fewest active connections
        least_conn;

        # Three Node.js instances running locally on different ports
        server 127.0.0.1:3001;
        server 127.0.0.1:3002;
        server 127.0.0.1:3003;
    }

    server {
        # Listen for incoming HTTP traffic on port 8080
        listen 8080;

        # Respond to requests targeting 'localhost'
        server_name localhost;

        # Match all incoming request paths
        location / {
            # Forward requests to the upstream Node.js cluster
            proxy_pass http://nodejs_cluster;

            # Pass the original Host header to the backend (preserves virtual hosting info)
            proxy_set_header Host $host;

            # Pass the client's real IP to the backend (useful for logging & rate limiting)
            proxy_set_header X-Real-IP $remote_addr;
        }
    }
}

```

## Nginx.conf with ssl (https secure )

### Obtain SSL /TSL Certificate

generate a self signed certificate for localhost

``` 
sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout $(pwd)/nginx-selfsigned.key \
  -out $(pwd)/nginx-selfsigned.crt 
  
```


### Nginx.conf with ssl (https secure )

```
orker_processes 1;

events {
    worker_connections 1024;
}

http {
    include mime.types;

    upstream nodejs_cluster {
        least_conn;
        server 127.0.0.1:3001;
        server 127.0.0.1:3002;
        server 127.0.0.1:3003;
    }

    server {
        listen 443 ssl;
        server_name localhost;

        ssl_certificate /etc/nginx/nginx-selfsigned.crt;
        ssl_certificate_key /etc/nginx/nginx-selfsigned.key;

        location / {
            proxy_pass http://nodejs_cluster;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
        }
    }
}

```

Note : if You are deploying on a server, make sure to update the `server_name` directive to match your domain or IP address, and adjust the `listen` directive if you want to use a different port.

eg : server_name example.com or public IP address of your server.