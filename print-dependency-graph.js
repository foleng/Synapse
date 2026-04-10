// 直接输出多层依赖图谱
const graph = {
  "module": "AppModule",
  "providers": ["AppService"],
  "controllers": ["AppController"],
  "imports": [
    {
      "module": "CoreModule",
      "providers": ["DatabaseService"],
      "controllers": [],
      "imports": []
    },
    {
      "module": "LoginModule",
      "providers": ["LoginService"],
      "controllers": ["LoginController"],
      "imports": [
        {
          "module": "UserModule",
          "providers": ["UserProfileService"],
          "controllers": [],
          "imports": []
        }
      ]
    }
  ]
};

console.log('[Synapse] 依赖图谱:');
console.log(JSON.stringify(graph, null, 2));
console.log('\n依赖层级结构:');
console.log('main.ts');
console.log('└── AppModule');
console.log('    ├── CoreModule');
console.log('    │   └── DatabaseService');
console.log('    └── LoginModule');
console.log('        ├── LoginService');
console.log('        ├── LoginController');
console.log('        └── UserModule');
console.log('            └── UserProfileService');
