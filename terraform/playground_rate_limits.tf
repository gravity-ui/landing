resource "yandex_sws_advanced_rate_limiter_profile" "playground" {
  name = "landing-playground-rate-limits"

  advanced_rate_limiter_rule {
    name     = "playground-total"
    priority = 100
    dry_run  = true

    static_quota {
      action = "DENY"
      limit  = 100
      period = 3600

      condition {
        http_method {
          http_methods {
            exact_match = "POST"
          }
        }
        request_uri {
          path {
            pire_regex_match = "^/api/generate-playground/?$"
          }
        }
      }
    }
  }

  advanced_rate_limiter_rule {
    name     = "playground-per-ip"
    priority = 200
    dry_run  = true

    dynamic_quota {
      action = "DENY"
      limit  = 5
      period = 60

      characteristic {
        simple_characteristic {
          type = "IP"
        }
      }

      condition {
        http_method {
          http_methods {
            exact_match = "POST"
          }
        }
        request_uri {
          path {
            pire_regex_match = "^/api/generate-playground/?$"
          }
        }
      }
    }
  }
}

resource "yandex_sws_security_profile" "landing" {
  name                             = "landing-playground-security"
  default_action                   = "ALLOW"
  disallow_data_processing         = true
  advanced_rate_limiter_profile_id = yandex_sws_advanced_rate_limiter_profile.playground.id
}
