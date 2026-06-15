export const swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'URL Shortener API',
        version: '1.0.0',
        description: 'API documentation for the MERN URL Shortener project.'
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Local development server'
        }
    ],
    paths: {
        '/auth/send-otp': {
            post: {
                summary: 'Send OTP to email',
                description: 'Validates email, generates a 4-digit OTP, saves it in Redis, and logs it to the console.',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    email: {
                                        type: 'string',
                                        format: 'email',
                                        example: 'test@example.com'
                                    }
                                },
                                required: ['email']
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'OTP generated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'OTP generated'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid input or email format',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: false
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Invalid email address'
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        '/auth/verify-otp': {
            post: {
                summary: 'Verify OTP and authenticate user',
                description: 'Validates OTP code. On success, registers/verifies the user in MongoDB and evicts the OTP from Redis.',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    email: {
                                        type: 'string',
                                        format: 'email',
                                        example: 'test@example.com'
                                    },
                                    otp: {
                                        type: 'string',
                                        example: '1234'
                                    }
                                },
                                required: ['email', 'otp']
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'OTP verified successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'OTP verified successfully'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid or expired OTP',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: false
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Invalid OTP'
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        '/url/shorten': {
            post: {
                summary: 'Shorten a destination URL',
                description: 'Validates the URL, generates a unique 6-character short code using nanoid, saves it in MongoDB, and returns the shortened link.',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    url: {
                                        type: 'string',
                                        format: 'uri',
                                        example: 'https://google.com'
                                    },
                                    userId: {
                                        type: 'string',
                                        example: '60d21b4667d0d8992e610c85'
                                    }
                                },
                                required: ['url']
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: 'URL shortened successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        shortCode: {
                                            type: 'string',
                                            example: 'abc123'
                                        },
                                        shortUrl: {
                                            type: 'string',
                                            example: 'http://localhost:3000/abc123'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid input or URL format',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: false
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Invalid URL'
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        '/{shortCode}': {
            get: {
                summary: 'Redirect to original URL',
                description: 'Performs cache-aside check. Checks Redis for shortCode, redirects on hit. On cache miss, queries MongoDB, caches the mapping in Redis, and redirects.',
                parameters: [
                    {
                        name: 'shortCode',
                        in: 'path',
                        required: true,
                        schema: {
                            type: 'string',
                            example: 'abc123'
                        },
                        description: 'The unique 6-character short code key'
                    }
                ],
                responses: {
                    302: {
                        description: 'Redirecting to original destination URL'
                    },
                    404: {
                        description: 'Short code not found',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: false
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Short URL not found'
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        '/debug/ttl/{email}': {
            get: {
                summary: 'Get remaining TTL for OTP',
                description: 'Read the remaining time-to-live (TTL) in seconds for the otp:{email} key stored in Redis.',
                parameters: [
                    {
                        name: 'email',
                        in: 'path',
                        required: true,
                        schema: {
                            type: 'string',
                            format: 'email',
                            example: 'test@example.com'
                        },
                        description: 'The user email associated with the OTP key'
                    }
                ],
                responses: {
                    200: {
                        description: 'Remaining key TTL in seconds',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        ttl: {
                                            type: 'integer',
                                            example: 245
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
};
