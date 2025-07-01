
window.onload = function() {
  // Build a system
  let url = window.location.search.match(/url=([^&]+)/);
  if (url && url.length > 1) {
    url = decodeURIComponent(url[1]);
  } else {
    url = window.location.origin;
  }
  let options = {
  "swaggerDoc": {
    "openapi": "3.0.0",
    "paths": {
      "/avatar-part": {
        "get": {
          "operationId": "AvatarPartController_getAvatarParts",
          "summary": "아바타 파츠 목록 조회",
          "description": "아바타 파츠 목록을 조회합니다. 슬롯별 필터링과 이름순/인기순/가격순 정렬을 지원합니다.",
          "parameters": [
            {
              "name": "job",
              "required": false,
              "in": "query",
              "description": "직업별 필터링 (32자리 해시값)",
              "schema": {
                "$ref": "#/components/schemas/JOB"
              }
            },
            {
              "name": "slot",
              "required": false,
              "in": "query",
              "description": "조회할 슬롯 (HEADGEAR, HAIR, FACE 등)",
              "schema": {
                "$ref": "#/components/schemas/SLOT"
              }
            },
            {
              "name": "page",
              "required": false,
              "in": "query",
              "description": "페이지 번호 (1부터 시작)",
              "schema": {
                "minimum": 1,
                "maximum": 1000,
                "default": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "query",
              "required": false,
              "in": "query",
              "description": "아바타 이름 검색 키워드 (부분 일치)",
              "schema": {
                "maxLength": 50,
                "example": "화이트 저지먼트",
                "type": "string"
              }
            },
            {
              "name": "orderBy",
              "required": false,
              "in": "query",
              "description": "정렬 방식 (NAME: 이름순, POPULARITY: 인기순, PRICE: 가격순)",
              "schema": {
                "$ref": "#/components/schemas/AVATAR_PART_ORDER_TYPE"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "아바타 파츠 목록이 성공적으로 조회되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/GetAvatarPartsResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "요청 파라미터가 유효하지 않습니다."
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "Avatar Part"
          ]
        },
        "post": {
          "operationId": "AvatarPartController_createAvatarPart",
          "summary": "아바타 파츠 생성",
          "description": "새로운 아바타 파츠를 생성합니다. 중복된 ID는 허용되지 않습니다.",
          "parameters": [],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateAvatarPartRequestDto"
                }
              }
            }
          },
          "responses": {
            "201": {
              "description": "아바타 파츠가 성공적으로 생성되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/GetAvatarPartResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "요청 데이터가 유효하지 않습니다. (ID 중복, 유효하지 않은 슬롯 등)"
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "Avatar Part"
          ]
        }
      },
      "/avatar-part/{id}": {
        "get": {
          "operationId": "AvatarPartController_getAvatarPart",
          "summary": "아바타 파츠 상세 조회",
          "description": "특정 아바타 파츠의 상세 정보를 조회합니다.",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "description": "조회할 아바타 파츠의 ID",
              "schema": {
                "example": "ac_cap0000abc123def456789012345678",
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "아바타 파츠 정보가 성공적으로 조회되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/GetAvatarPartResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "존재하지 않는 아바타 파츠 ID입니다."
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "Avatar Part"
          ]
        }
      },
      "/avatar-part/{id}/price": {
        "patch": {
          "operationId": "AvatarPartController_updateAvatarPartPrice",
          "summary": "아바타 파츠 가격 업데이트",
          "description": "아바타 파츠의 최근 거래가, 최저 등록가, 평균 거래가를 업데이트합니다.",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "description": "가격을 업데이트할 아바타 파츠의 ID",
              "schema": {
                "example": "ac_cap0000abc123def456789012345678",
                "type": "string"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateAvatarPartPriceRequestDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "아바타 파츠 가격이 성공적으로 업데이트되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/GetAvatarPartResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "존재하지 않는 아바타 파츠 ID이거나 요청 데이터가 유효하지 않습니다."
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "Avatar Part"
          ]
        }
      },
      "/look": {
        "get": {
          "operationId": "LookController_getLookList",
          "summary": "룩 목록 조회",
          "description": "룩 목록을 페이지네이션으로 조회합니다. 최신순으로 정렬되며, 각 룩의 기본 정보와 통계를 포함합니다.",
          "parameters": [
            {
              "name": "orderBy",
              "required": false,
              "in": "query",
              "description": "정렬 기준",
              "schema": {
                "$ref": "#/components/schemas/LOOK_ORDER_TYPE"
              }
            },
            {
              "name": "job",
              "required": false,
              "in": "query",
              "description": "필터링할 직업 (선택 사항)",
              "schema": {
                "$ref": "#/components/schemas/JOB"
              }
            },
            {
              "name": "avatarPartIds",
              "required": false,
              "in": "query",
              "description": "필터링할 아바타 파츠 ID 목록 (선택 사항)",
              "schema": {
                "maxItems": 20,
                "example": [
                  "ce07da9eb1edcb5353a8a5f3226fef6a",
                  "a1b2c3d4e5f67890123456789abcdef0"
                ],
                "type": "array",
                "items": {
                  "type": "string"
                }
              }
            },
            {
              "name": "page",
              "required": false,
              "in": "query",
              "description": "페이지 번호 (기본값: 1)",
              "schema": {
                "minimum": 1,
                "maximum": 1000,
                "default": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "size",
              "required": false,
              "in": "query",
              "description": "페이지당 항목 수",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "default": 20,
                "example": 20,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "description": "페이지당 항목 수 (기본값: 10, 최대: 50)",
              "schema": {
                "example": 10
              }
            }
          ],
          "responses": {
            "200": {
              "description": "룩 목록이 성공적으로 조회되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/GetLookListResponseDto"
                  }
                }
              }
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "Look"
          ]
        },
        "post": {
          "operationId": "LookController_createLook",
          "summary": "룩 생성",
          "description": "새로운 룩을 생성합니다. 아바타 파츠들을 조합하여 썸네일을 생성하고 저장합니다.",
          "parameters": [],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PostLookRequestDto"
                }
              }
            }
          },
          "responses": {
            "201": {
              "description": "룩이 성공적으로 생성되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/PostLookResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "요청 데이터가 유효하지 않습니다. (존재하지 않는 아바타 파츠, 직업 불일치 등)"
            },
            "500": {
              "description": "룩 생성 중 서버 오류가 발생했습니다."
            }
          },
          "tags": [
            "Look"
          ]
        }
      },
      "/look/{id}": {
        "get": {
          "operationId": "LookController_getLook",
          "summary": "룩 상세 조회",
          "description": "특정 룩의 상세 정보를 조회합니다. 사용된 아바타 파츠들과 염색 정보를 포함하며, 조회 시 조회수가 증가합니다.",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "description": "조회할 룩의 ID (UUID v4)",
              "schema": {
                "example": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "룩 정보가 성공적으로 조회되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/GetLookDetailResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "존재하지 않는 룩 ID입니다."
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "Look"
          ]
        },
        "patch": {
          "operationId": "LookController_updateLook",
          "summary": "룩 조회수 증가",
          "description": "\n특정 룩의 조회수를 증가시킵니다. PATCH 메서드 사용. IP 기반으로 10초 쿨다운을 적용합니다.\n\n**사용 예시:**\n```\nPATCH /look/{id}\nContent-Type: application/json\n\n{\n  \"action\": \"view\"\n}\n```\n    ",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "description": "조회수를 증가시킬 룩의 ID",
              "schema": {
                "example": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
                "type": "string"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "description": "업데이트 액션 정보",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PatchLookRequestDto"
                },
                "examples": {
                  "view": {
                    "summary": "조회수 증가",
                    "description": "룩의 조회수를 1 증가시킵니다",
                    "value": {
                      "action": "view"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "조회수가 성공적으로 처리되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/PostLookViewResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "존재하지 않는 룩 ID이거나 지원하지 않는 액션입니다."
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "Look"
          ]
        }
      },
      "/look/{id}/likes": {
        "put": {
          "operationId": "LookController_toggleLike",
          "summary": "룩 좋아요 토글",
          "description": "특정 룩의 좋아요 상태를 토글합니다. PUT 메서드 사용으로 idempotent 보장. IP 기반으로 중복을 방지합니다.",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "description": "좋아요를 토글할 룩의 ID",
              "schema": {
                "example": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "좋아요가 성공적으로 처리되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/PostLookLikeResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "존재하지 않는 룩 ID입니다."
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "Look"
          ]
        }
      },
      "/look/previews": {
        "post": {
          "operationId": "LookController_createPreview",
          "summary": "룩 미리보기 생성",
          "description": "\n룩 데이터를 받아 미리보기 이미지를 생성합니다. \n실제 저장하지 않고 Base64 데이터를 반환합니다.\n\n**사용 예시:**\n```\nPOST /look/previews\nContent-Type: application/json\n\n{\n  \"job\": \"b9cb48777665de22c006fabaf9a560b3\",\n  \"items\": [\n    {\"slot\": \"HEADGEAR\", \"id\": \"ce07da9eb1edcb5353a8a5f3226fef6a\", \"dye\": 1}\n  ]\n}\n```\n    ",
          "parameters": [],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PostLookRequestDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "미리보기 이미지가 성공적으로 생성되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/PostLookPreviewResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "요청 데이터가 유효하지 않습니다. (존재하지 않는 아바타 파츠, 직업 불일치 등)"
            },
            "500": {
              "description": "썸네일 생성 중 서버 오류가 발생했습니다."
            }
          },
          "tags": [
            "Look"
          ]
        }
      },
      "/look/previews/animations": {
        "post": {
          "operationId": "LookController_createAnimationPreview",
          "summary": "룩 애니메이션 미리보기 생성",
          "description": "\n룩 데이터를 받아 애니메이션 미리보기를 생성합니다. \n실제 저장하지 않고 Base64 GIF 데이터를 반환합니다.\n\n**사용 예시:**\n```\nPOST /look/previews/animations\nContent-Type: application/json\n\n{\n  \"job\": \"b9cb48777665de22c006fabaf9a560b3\",\n  \"items\": [\n    {\"slot\": \"HEADGEAR\", \"id\": \"ce07da9eb1edcb5353a8a5f3226fef6a\", \"dye\": 1}\n  ],\n  \"motionType\": \"WALK\"\n}\n```\n    ",
          "parameters": [],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PostLookAnimationPreviewRequestDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "애니메이션 미리보기가 성공적으로 생성되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/PostLookAnimationResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "요청 데이터가 유효하지 않습니다. (존재하지 않는 아바타 파츠, 직업 불일치 등)"
            },
            "500": {
              "description": "애니메이션 생성 중 서버 오류가 발생했습니다."
            }
          },
          "tags": [
            "Look"
          ]
        }
      },
      "/look/{id}/animations": {
        "get": {
          "operationId": "LookController_getLookAnimations",
          "summary": "룩 애니메이션 조회",
          "description": "저장된 룩의 애니메이션 GIF를 조회합니다.",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "description": "애니메이션을 조회할 룩의 ID",
              "schema": {
                "example": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
                "type": "string"
              }
            },
            {
              "name": "motionType",
              "required": false,
              "in": "query",
              "description": "애니메이션 모션 타입",
              "schema": {
                "default": "IDLE",
                "example": "IDLE",
                "enum": [
                  "WALK",
                  "IDLE",
                  "IDLE2",
                  "JUMP"
                ],
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "애니메이션이 성공적으로 조회되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/PostLookAnimationResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "존재하지 않는 룩 ID입니다."
            },
            "500": {
              "description": "애니메이션 조회 중 서버 오류가 발생했습니다."
            }
          },
          "tags": [
            "Look"
          ]
        }
      },
      "/notice": {
        "get": {
          "operationId": "NoticeController_getNoticeList",
          "summary": "공지사항 목록 조회",
          "description": "공지사항 목록을 조회합니다. 페이지네이션을 적용하여 한 페이지에 5개씩 반환하며, 최신순으로 정렬됩니다.",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "description": "페이지 번호 (1부터 시작)",
              "schema": {
                "minimum": 1,
                "maximum": 1000,
                "default": 1,
                "example": 1,
                "type": "number"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "공지사항 목록이 성공적으로 조회되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/GetNoticeListResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "요청 파라미터가 유효하지 않습니다."
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "공지사항 API"
          ]
        }
      },
      "/notice/{id}": {
        "get": {
          "operationId": "NoticeController_getNotice",
          "summary": "공지사항 상세 조회",
          "description": "특정 공지사항의 상세 정보를 조회합니다. 제목, 내용, 작성일시 등 모든 정보를 포함합니다.",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "description": "조회할 공지사항의 ID",
              "schema": {
                "example": 1,
                "type": "integer"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "공지사항 정보가 성공적으로 조회되었습니다.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/GetNoticeDetailResponseDto"
                  }
                }
              }
            },
            "400": {
              "description": "존재하지 않는 공지사항 ID입니다."
            },
            "500": {
              "description": "서버 내부 오류가 발생했습니다."
            }
          },
          "tags": [
            "공지사항 API"
          ]
        }
      }
    },
    "info": {
      "title": "DNF avatar simulator",
      "description": "DNF avatar simulator API description",
      "version": "1.0",
      "contact": {}
    },
    "tags": [],
    "servers": [],
    "components": {
      "schemas": {
        "JOB": {
          "type": "string",
          "description": "룩을 적용할 캐릭터 직업",
          "enum": [
            "41f1cdc2ff58bb5fdc287be0db2a8df3",
            "1645c45aabb008c98406b3a16447040d",
            "ca0f0e0e9e1d55b5f9955b03d9dd213c",
            "a7a059ebe9e6054c0644b40ef316d6e9",
            "afdf3b989339de478e85b614d274d1ef",
            "944b9aab492c15a8474f96947ceeb9e4",
            "a5ccbaf5538981c6ef99b236c0a60b73",
            "3909d0b188e9c95311399f776e331da5",
            "f6a4ad30555b99b499c07835f87ce522",
            "0c1b401bb09241570d364420b3ba3fd7",
            "ddc49e9ad1ff72a00b53c6cff5b1e920",
            "0ee8fa5dc525c1a1f23fc6911e921e4a",
            "3deb7be5f01953ac8b1ecaa1e25e0420",
            "986c2b3d72ee0e4a0b7fcfbe786d4e02",
            "b9cb48777665de22c006fabaf9a560b3"
          ]
        },
        "SLOT": {
          "type": "string",
          "description": "아바타 장착 부위 (슬롯)",
          "enum": [
            "HEADGEAR",
            "HAIR",
            "FACE",
            "JACKET",
            "PANTS",
            "SHOES",
            "BREAST",
            "WAIST",
            "SKIN",
            "WEAPON"
          ]
        },
        "AVATAR_PART_ORDER_TYPE": {
          "type": "string",
          "enum": [
            "NAME",
            "POPULARITY",
            "PRICE"
          ]
        },
        "GetAvatarPartsResponseDto": {
          "type": "object",
          "properties": {
            "items": {
              "description": "조회된 아바타 파츠 목록",
              "items": {
                "type": "array"
              },
              "type": "array"
            },
            "isLastPage": {
              "type": "boolean",
              "description": "마지막 페이지 여부 (true: 마지막 페이지, false: 다음 페이지 있음)",
              "example": false
            },
            "currentPage": {
              "type": "number",
              "description": "현재 페이지 번호 (1부터 시작)",
              "example": 1,
              "minimum": 1
            }
          },
          "required": [
            "items",
            "isLastPage",
            "currentPage"
          ]
        },
        "CreateAvatarPartRequestDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "description": "아바타 파츠 고유 ID (32-64자리 16진수 해시)",
              "example": "038e531129c85ce7ef7730b221c0b365",
              "minLength": 32,
              "maxLength": 64,
              "pattern": "^[a-fA-F0-9]{32,64}$"
            },
            "job": {
              "example": "ca0f0e0e9e1d55b5f9955b03d9dd213c",
              "$ref": "#/components/schemas/JOB"
            },
            "slot": {
              "example": "HEADGEAR",
              "$ref": "#/components/schemas/SLOT"
            },
            "code": {
              "type": "string",
              "description": "게임 내부 아바타 코드",
              "example": "asdasdasdasdasdas",
              "maxLength": 50
            },
            "name": {
              "type": "string",
              "description": "아바타 파츠 표시명 (사용자에게 보여지는 이름)",
              "example": "보석 장식 끈 목걸이[D타입]",
              "maxLength": 100
            }
          },
          "required": [
            "id",
            "job",
            "slot",
            "code",
            "name"
          ]
        },
        "GetAvatarPartResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "description": "아바타 파츠 고유 ID (16진수 해시)",
              "example": "ce07da9eb1edcb5353a8a5f3226fef6a"
            },
            "name": {
              "type": "string",
              "description": "아바타 파츠 표시명",
              "example": "보석 장식 끈 목걸이[D타입]"
            },
            "slot": {
              "$ref": "#/components/schemas/SLOT"
            },
            "job": {
              "example": "ca0f0e0e9e1d55b5f9955b03d9dd213c",
              "$ref": "#/components/schemas/JOB"
            },
            "recentPrice": {
              "type": "number",
              "description": "최근 거래가",
              "example": 150000,
              "nullable": true
            },
            "lowestPrice": {
              "type": "number",
              "description": "최저 등록가",
              "example": 120000,
              "nullable": true
            },
            "averagePrice": {
              "type": "number",
              "description": "평균 거래가",
              "example": 140000,
              "nullable": true
            },
            "updatedAt": {
              "format": "date-time",
              "type": "string",
              "description": "가격 정보 수정일시",
              "example": "2023-12-07T10:30:00Z"
            }
          },
          "required": [
            "id",
            "name",
            "slot",
            "job"
          ]
        },
        "UpdateAvatarPartPriceRequestDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "description": "아바타 파츠 고유 ID (16진수 해시)",
              "example": "ce07da9eb1edcb5353a8a5f3226fef6a"
            },
            "recentPrice": {
              "type": "number",
              "description": "최근 거래가",
              "example": 150000,
              "minimum": 0
            },
            "lowestPrice": {
              "type": "number",
              "description": "최저 등록가",
              "example": 120000,
              "minimum": 0
            },
            "averagePrice": {
              "type": "number",
              "description": "평균 거래가",
              "example": 140000,
              "minimum": 0
            }
          },
          "required": [
            "id"
          ]
        },
        "LOOK_ORDER_TYPE": {
          "type": "string",
          "enum": [
            "LIKE",
            "DATE",
            "RANDOM"
          ]
        },
        "PaginationInfoDto": {
          "type": "object",
          "properties": {
            "currentPage": {
              "type": "number",
              "description": "현재 페이지 번호",
              "example": 1,
              "minimum": 1
            },
            "pageSize": {
              "type": "number",
              "description": "페이지당 항목 수",
              "example": 20,
              "minimum": 1
            },
            "totalItems": {
              "type": "number",
              "description": "전체 항목 수",
              "example": 1234,
              "minimum": 0
            },
            "totalPages": {
              "type": "number",
              "description": "전체 페이지 수",
              "example": 62,
              "minimum": 0
            },
            "hasNext": {
              "type": "boolean",
              "description": "다음 페이지 존재 여부",
              "example": true
            },
            "hasPrevious": {
              "type": "boolean",
              "description": "이전 페이지 존재 여부",
              "example": false
            }
          },
          "required": [
            "currentPage",
            "pageSize",
            "totalItems",
            "totalPages",
            "hasNext",
            "hasPrevious"
          ]
        },
        "GetLookListResponseDto": {
          "type": "object",
          "properties": {
            "items": {
              "description": "룩 목록",
              "items": {
                "type": "array"
              },
              "type": "array"
            },
            "pagination": {
              "description": "페이지네이션 정보",
              "allOf": [
                {
                  "$ref": "#/components/schemas/PaginationInfoDto"
                }
              ]
            }
          },
          "required": [
            "items",
            "pagination"
          ]
        },
        "PostLookRequestDto": {
          "type": "object",
          "properties": {
            "job": {
              "example": "ca0f0e0e9e1d55b5f9955b03d9dd213c",
              "$ref": "#/components/schemas/JOB"
            },
            "items": {
              "description": "룩을 구성하는 아바타 파츠 목록 (각 슬롯별 아바타 + 선택적 염색 정보)",
              "minItems": 1,
              "maxItems": 20,
              "items": {
                "type": "array"
              },
              "type": "array"
            }
          },
          "required": [
            "job",
            "items"
          ]
        },
        "PostLookResponseDto": {
          "type": "object",
          "properties": {
            "lookId": {
              "type": "string",
              "description": "생성된 룩의 고유 ID (UUID v4)",
              "example": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
              "format": "uuid"
            },
            "message": {
              "type": "string",
              "description": "룩 생성 결과 메시지",
              "example": "룩이 성공적으로 생성되었습니다."
            }
          },
          "required": [
            "lookId",
            "message"
          ]
        },
        "GetLookDetailResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "description": "룩의 고유 ID",
              "example": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
              "format": "uuid"
            },
            "job": {
              "example": "b9cb48777665de22c006fabaf9a560b3",
              "$ref": "#/components/schemas/JOB"
            },
            "likeCount": {
              "type": "number",
              "description": "좋아요 수",
              "example": 42,
              "minimum": 0
            },
            "viewCount": {
              "type": "number",
              "description": "조회수",
              "example": 156,
              "minimum": 0
            },
            "createdAt": {
              "format": "date-time",
              "type": "string",
              "description": "룩 생성일시",
              "example": "2024-01-15T12:30:45.123Z"
            },
            "lookAvatarParts": {
              "description": "룩을 구성하는 아바타 파츠들의 상세 정보",
              "items": {
                "type": "array"
              },
              "type": "array"
            }
          },
          "required": [
            "id",
            "job",
            "likeCount",
            "viewCount",
            "createdAt",
            "lookAvatarParts"
          ]
        },
        "PostLookLikeResponseDto": {
          "type": "object",
          "properties": {
            "message": {
              "type": "string",
              "description": "좋아요 처리 결과 메시지",
              "examples": {
                "success": {
                  "value": "좋아요가 추가되었습니다.",
                  "description": "첫 번째 좋아요인 경우"
                },
                "duplicate": {
                  "value": "이미 좋아요를 눌렀습니다.",
                  "description": "이미 좋아요를 누른 경우"
                }
              }
            },
            "isNewLike": {
              "type": "boolean",
              "description": "좋아요가 실제로 추가되었는지 여부",
              "example": true
            },
            "totalLikeCount": {
              "type": "number",
              "description": "현재 좋아요 총 개수",
              "example": 43,
              "minimum": 0
            },
            "isLiked": {
              "type": "boolean",
              "description": "사용자가 이 룩에 좋아요를 눌렀는지 여부",
              "example": true
            }
          },
          "required": [
            "message",
            "isNewLike",
            "totalLikeCount",
            "isLiked"
          ]
        },
        "PatchLookRequestDto": {
          "type": "object",
          "properties": {
            "action": {
              "type": "string",
              "description": "업데이트 액션 타입 (현재는 view만 지원)",
              "enum": [
                "view"
              ],
              "example": "view"
            }
          }
        },
        "PostLookViewResponseDto": {
          "type": "object",
          "properties": {
            "message": {
              "type": "string",
              "description": "조회수 증가 처리 결과 메시지",
              "examples": {
                "success": {
                  "value": "조회수가 증가되었습니다.",
                  "description": "조회수 증가 성공"
                },
                "cooldown": {
                  "value": "10초 이내에 다시 조회수를 증가시킬 수 없습니다.",
                  "description": "쿨다운 중인 경우"
                }
              }
            },
            "isNewView": {
              "type": "boolean",
              "description": "조회수가 실제로 증가되었는지 여부",
              "example": true
            },
            "totalViewCount": {
              "type": "number",
              "description": "현재 조회수 총 개수",
              "example": 157,
              "minimum": 0
            },
            "cooldownRemaining": {
              "type": "number",
              "description": "다음 조회수 증가까지 남은 쿨다운 시간 (초)",
              "example": 7,
              "minimum": 0,
              "maximum": 10
            }
          },
          "required": [
            "message",
            "isNewView",
            "totalViewCount"
          ]
        },
        "PostLookPreviewResponseDto": {
          "type": "object",
          "properties": {
            "dataUrl": {
              "type": "string",
              "description": "프론트엔드에서 바로 사용할 수 있는 Data URL 형식",
              "example": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADmCAYAAACWkmn8AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEgAACxIB0t1+/AAAABx0RVh0U29mdHdhcmUAQWRvYmUgRmlyZXdvcmtzIENTNui8sowAAAAWdEVYdENyZWF0aW9uIFRpbWUAMDEvMTkvMTk4OTkxNjQz..."
            }
          },
          "required": [
            "dataUrl"
          ]
        },
        "PostLookAnimationPreviewRequestDto": {
          "type": "object",
          "properties": {
            "job": {
              "example": "ca0f0e0e9e1d55b5f9955b03d9dd213c",
              "$ref": "#/components/schemas/JOB"
            },
            "items": {
              "description": "룩을 구성하는 아바타 파츠 목록 (각 슬롯별 아바타 + 선택적 염색 정보)",
              "minItems": 1,
              "maxItems": 20,
              "items": {
                "type": "array"
              },
              "type": "array"
            },
            "motionType": {
              "type": "string",
              "description": "모션 타입",
              "enum": [
                "WALK",
                "IDLE",
                "IDLE2",
                "JUMP"
              ],
              "example": "WALK",
              "default": "IDLE"
            }
          },
          "required": [
            "job",
            "items"
          ]
        },
        "PostLookAnimationResponseDto": {
          "type": "object",
          "properties": {
            "dataUrl": {
              "type": "string",
              "description": "Data URL 형식의 애니메이션 GIF",
              "example": "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP..."
            },
            "motionType": {
              "type": "string",
              "description": "애니메이션 모션 타입",
              "example": "IDLE"
            }
          },
          "required": [
            "dataUrl",
            "motionType"
          ]
        },
        "NoticeListPaginationDto": {
          "type": "object",
          "properties": {
            "currentPage": {
              "type": "number",
              "description": "현재 페이지 번호",
              "example": 1,
              "minimum": 1
            },
            "pageSize": {
              "type": "number",
              "description": "페이지당 항목 수",
              "example": 5
            },
            "totalItems": {
              "type": "number",
              "description": "전체 공지사항 수",
              "example": 23,
              "minimum": 0
            },
            "totalPages": {
              "type": "number",
              "description": "전체 페이지 수",
              "example": 5,
              "minimum": 0
            },
            "hasNext": {
              "type": "boolean",
              "description": "다음 페이지 존재 여부",
              "example": true
            },
            "hasPrevious": {
              "type": "boolean",
              "description": "이전 페이지 존재 여부",
              "example": false
            }
          },
          "required": [
            "currentPage",
            "pageSize",
            "totalItems",
            "totalPages",
            "hasNext",
            "hasPrevious"
          ]
        },
        "GetNoticeListResponseDto": {
          "type": "object",
          "properties": {
            "items": {
              "description": "공지사항 목록",
              "items": {
                "type": "array"
              },
              "type": "array"
            },
            "pagination": {
              "description": "페이지네이션 정보",
              "allOf": [
                {
                  "$ref": "#/components/schemas/NoticeListPaginationDto"
                }
              ]
            }
          },
          "required": [
            "items",
            "pagination"
          ]
        },
        "GetNoticeDetailResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "number",
              "description": "공지사항의 고유 ID",
              "example": 1
            },
            "title": {
              "type": "string",
              "description": "공지사항 제목",
              "example": "서비스 점검 안내"
            },
            "content": {
              "type": "string",
              "description": "공지사항 내용",
              "example": "안녕하세요. 다음과 같이 서비스 점검을 진행하겠습니다.\n\n점검 시간: 2024년 1월 15일 오전 2시 ~ 오전 6시\n점검 내용: 시스템 안정화 및 신규 기능 업데이트\n\n점검 중에는 서비스 이용이 제한될 수 있습니다.\n이용에 불편을 드려 죄송합니다."
            },
            "createdAt": {
              "format": "date-time",
              "type": "string",
              "description": "공지사항 작성일시",
              "example": "2024-01-15T12:30:45.123Z"
            }
          },
          "required": [
            "id",
            "title",
            "content",
            "createdAt"
          ]
        }
      }
    }
  },
  "customOptions": {}
};
  url = options.swaggerUrl || url
  let urls = options.swaggerUrls
  let customOptions = options.customOptions
  let spec1 = options.swaggerDoc
  let swaggerOptions = {
    spec: spec1,
    url: url,
    urls: urls,
    dom_id: '#swagger-ui',
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout"
  }
  for (let attrname in customOptions) {
    swaggerOptions[attrname] = customOptions[attrname];
  }
  let ui = SwaggerUIBundle(swaggerOptions)

  if (customOptions.initOAuth) {
    ui.initOAuth(customOptions.initOAuth)
  }

  if (customOptions.authAction) {
    ui.authActions.authorize(customOptions.authAction)
  }
  
  window.ui = ui
}
