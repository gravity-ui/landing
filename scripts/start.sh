#!/bin/sh
set -e

echo "Installing Yandex Cloud CLI..."

curl -sSL https://storage.yandexcloud.net/yandexcloud-yc/install.sh | bash

export PATH=$PATH:$HOME/yandex-cloud/bin

SECRET_ID="e6q2afdufj7scuv328to"
OPENAI_SECRET_ID="e6qu1j3jn6msvmv7lqj6"
# Set the Playground agent Lockbox secret ID before deploying.
AI_STUDIO_PLAYGROUND_AGENT_SECRET_ID=""

GITHUB_APP_ID=$(yc lockbox payload get --id $SECRET_ID --key app_id)
GITHUB_APP_INSTALLATION_ID=$(yc lockbox payload get --id $SECRET_ID --key installation_id)
GITHUB_APP_PRIVATE_KEY=$(yc lockbox payload get --id $SECRET_ID --key private_key)
OPENAI_API_KEY=$(yc lockbox payload get --id $OPENAI_SECRET_ID --key openai_api_key)
OPENAI_MODEL=$(yc lockbox payload get --id $OPENAI_SECRET_ID --key openai_model)
OPENAI_BASE_URL=$(yc lockbox payload get --id $OPENAI_SECRET_ID --key openai_base_url)
OPENAI_PROMPT_ID=$(yc lockbox payload get --id $OPENAI_SECRET_ID --key openai_prompt_id)

export GITHUB_APP_ID
export GITHUB_APP_INSTALLATION_ID
export GITHUB_APP_PRIVATE_KEY
export OPENAI_API_KEY
export OPENAI_MODEL
export OPENAI_BASE_URL
export OPENAI_PROMPT_ID
export TRANSFORMERS_CACHE_DIR=/app/.model-cache

# Theme gallery submissions (src/api/themes) have their own GitHub App with write access to
# the gallery repository only: the client id and secret sign visitors in, the client id and the
# private key create their branches. It is not the read-only app above (GITHUB_APP_ID).
# The feature is optional: if a value cannot be read, the server starts anyway and
# reports theme submission as not configured.
THEMES_SECRET_ID="e6q5klbssbr1gkrba1ju"

read_themes_secret() {
    yc lockbox payload get --id $THEMES_SECRET_ID --key "$1" || {
        echo "Warning: cannot read '$1' from Lockbox, theme submission stays disabled" >&2
    }
}

GITHUB_OAUTH_CLIENT_ID=$(read_themes_secret GITHUB_OAUTH_CLIENT_ID)
GITHUB_OAUTH_CLIENT_SECRET=$(read_themes_secret GITHUB_OAUTH_CLIENT_SECRET)
THEMES_SESSION_SECRET=$(read_themes_secret THEMES_SESSION_SECRET)
THEMES_REPOSITORY=$(read_themes_secret THEMES_REPOSITORY)
# Optional: without it the key of the app above (GITHUB_APP_PRIVATE_KEY) is used, which is
# right when visitors sign in with that same app.
THEMES_GITHUB_APP_PRIVATE_KEY=$(yc lockbox payload get --id $THEMES_SECRET_ID --key THEMES_GITHUB_APP_PRIVATE_KEY 2>/dev/null || true)

export GITHUB_OAUTH_CLIENT_ID
export GITHUB_OAUTH_CLIENT_SECRET
export THEMES_SESSION_SECRET
export THEMES_REPOSITORY
export THEMES_GITHUB_APP_PRIVATE_KEY

if [ -n "${AI_STUDIO_PLAYGROUND_AGENT_SECRET_ID:-}" ] &&
    AI_STUDIO_PLAYGROUND_AGENT_BASE_URL=$(yc lockbox payload get --id "$AI_STUDIO_PLAYGROUND_AGENT_SECRET_ID" --key ai_studio_playground_agent_base_url) &&
    AI_STUDIO_PLAYGROUND_AGENT_API_KEY=$(yc lockbox payload get --id "$AI_STUDIO_PLAYGROUND_AGENT_SECRET_ID" --key ai_studio_playground_agent_api_key) &&
    AI_STUDIO_PLAYGROUND_AGENT_PROJECT_ID=$(yc lockbox payload get --id "$AI_STUDIO_PLAYGROUND_AGENT_SECRET_ID" --key ai_studio_playground_agent_project_id) &&
    AI_STUDIO_PLAYGROUND_AGENT_ID=$(yc lockbox payload get --id "$AI_STUDIO_PLAYGROUND_AGENT_SECRET_ID" --key ai_studio_playground_agent_id); then
    export AI_STUDIO_PLAYGROUND_AGENT_BASE_URL
    export AI_STUDIO_PLAYGROUND_AGENT_API_KEY
    export AI_STUDIO_PLAYGROUND_AGENT_PROJECT_ID
    export AI_STUDIO_PLAYGROUND_AGENT_ID
else
    echo "Playground agent configuration is unavailable; starting server without custom playground generation." >&2
fi

echo "Starting server..."
exec node server.js
