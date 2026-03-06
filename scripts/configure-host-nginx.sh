#!/bin/bash
# Configure host nginx for the SFX pitch frontend.
# Intended to be executed on the server by the self-hosted GitHub Actions runner.

set -euo pipefail

SFXPITCH_SITE_NAME="${SFXPITCH_SITE_NAME:-sfxpitch}"
SFXPITCH_BIND_IP="${SFXPITCH_BIND_IP:-15.204.20.248}"
SFXPITCH_ADDITIONAL_BIND_IPS="${SFXPITCH_ADDITIONAL_BIND_IPS:-15.204.96.108}"
SFXPITCH_SERVER_NAMES="${SFXPITCH_SERVER_NAMES:-sfxpitch.userinterfaces.shop}"
SFXPITCH_SERVER_NAMES="${SFXPITCH_SERVER_NAMES//,/ }"
SFXPITCH_CERT_PATH="${SFXPITCH_CERT_PATH:-/etc/nginx/ssl/cloudflare-origin.pem}"
SFXPITCH_CERT_KEY_PATH="${SFXPITCH_CERT_KEY_PATH:-/etc/nginx/ssl/cloudflare-origin.key}"
SFXPITCH_FRONTEND_UPSTREAM="${SFXPITCH_FRONTEND_UPSTREAM:-127.0.0.1:3005}"
SFXPITCH_BACKEND_UPSTREAM="${SFXPITCH_BACKEND_UPSTREAM:-127.0.0.1:8084}"

if [ ! -f "$SFXPITCH_CERT_PATH" ]; then
    echo "ERROR: SSL cert not found at $SFXPITCH_CERT_PATH"
    exit 1
fi

if [ ! -f "$SFXPITCH_CERT_KEY_PATH" ]; then
    echo "ERROR: SSL key not found at $SFXPITCH_CERT_KEY_PATH"
    exit 1
fi

mkdir -p /etc/nginx/sites-available /etc/nginx/sites-enabled

LISTEN_HTTP_LINES="    listen ${SFXPITCH_BIND_IP}:80;"
LISTEN_HTTPS_LINES="    listen ${SFXPITCH_BIND_IP}:443 ssl http2;"
IFS=',' read -r -a _extra_ips <<< "$SFXPITCH_ADDITIONAL_BIND_IPS"
for _raw_ip in "${_extra_ips[@]}"; do
    _ip="$(echo "$_raw_ip" | xargs)"
    if [ -z "$_ip" ] || [ "$_ip" = "$SFXPITCH_BIND_IP" ]; then
        continue
    fi
    LISTEN_HTTP_LINES="${LISTEN_HTTP_LINES}
    listen ${_ip}:80;"
    LISTEN_HTTPS_LINES="${LISTEN_HTTPS_LINES}
    listen ${_ip}:443 ssl http2;"
done

if [ -f "/etc/nginx/sites-available/${SFXPITCH_SITE_NAME}" ]; then
    cp "/etc/nginx/sites-available/${SFXPITCH_SITE_NAME}" \
       "/etc/nginx/sites-available/${SFXPITCH_SITE_NAME}.bak.$(date +%Y%m%d%H%M%S)"
fi

cat > "/etc/nginx/sites-available/${SFXPITCH_SITE_NAME}" <<EOF
upstream sfxpitch_frontend {
    server ${SFXPITCH_FRONTEND_UPSTREAM};
    keepalive 16;
}

upstream sfxpitch_backend {
    server ${SFXPITCH_BACKEND_UPSTREAM};
    keepalive 16;
}

server {
${LISTEN_HTTP_LINES}
    server_name ${SFXPITCH_SERVER_NAMES};
    return 301 https://\$host\$request_uri;
}

server {
${LISTEN_HTTPS_LINES}
    server_name ${SFXPITCH_SERVER_NAMES};

    ssl_certificate ${SFXPITCH_CERT_PATH};
    ssl_certificate_key ${SFXPITCH_CERT_KEY_PATH};
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES128-GCM-SHA256:ECDHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;

    gzip on;
    gzip_types text/plain text/css text/javascript application/javascript application/json image/svg+xml;
    gzip_min_length 1024;
    gzip_vary on;

    proxy_buffering on;
    proxy_buffer_size 4k;
    proxy_buffers 8 4k;

    add_header X-Frame-Options SAMEORIGIN always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;

    location / {
        proxy_pass http://sfxpitch_frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    location /api/ {
        proxy_pass http://sfxpitch_backend;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

ln -sfn "/etc/nginx/sites-available/${SFXPITCH_SITE_NAME}" "/etc/nginx/sites-enabled/${SFXPITCH_SITE_NAME}"

nginx -t
systemctl reload nginx

echo "Configured nginx site '${SFXPITCH_SITE_NAME}' for: ${SFXPITCH_SERVER_NAMES}"
echo "Frontend upstream: ${SFXPITCH_FRONTEND_UPSTREAM}"
echo "Backend upstream: ${SFXPITCH_BACKEND_UPSTREAM}"
