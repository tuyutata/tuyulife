// 声明途遇生活的配置项及iOS、Android自动化入口。 / Declare TuyuLife configuration and iOS/Android automation entry points.

export const manifest=Object.freeze({
  "schema": 1,
  "product_id": "tuyulife",
  "configuration": {
    "id": "tuyulife",
    "kind": "tuyu",
    "title": "途遇生活配置",
    "items": [
      {
        "name": "APP_KEY",
        "description": "安卓应用正式签名材料",
        "accessLevel": "protected",
        "kind": "android-signing",
        "format": "不适用"
      },
      {
        "name": "IOS_KEY",
        "description": "苹果移动应用正式签名证书",
        "accessLevel": "protected",
        "kind": "ios-signing",
        "format": "不适用"
      },
      {
        "name": "TUYULIFE_PROFILE",
        "description": "途遇生活描述文件",
        "accessLevel": "protected",
        "kind": "ios-signing",
        "format": "ios_profile:com.tuyulife"
      }
    ]
  }
});
export function describeConfiguration(){return JSON.parse(JSON.stringify(manifest));}

// 本产品Workflow坐标声明。 / Workflow-coordinate declarations for this product.
export const workflows=Object.freeze({"ios":"ios.yml","android":"android.yml"});

// 只返回声明数据；派发与观察归通用调用方，版本及交付归本仓YAML。 / Return declaration data only; the shared caller owns dispatch/observation, and this repository's YAML owns versions and delivery.
export function describeAction({flow,platform,inputs={}}){
 const workflow=workflows[platform];
 if(flow==='release'&&workflow)return {repository:"tuyutata/tuyulife",workflow,ref:'main',inputs};
 throw Error('本产品未声明该流程：'+flow+'·'+platform);
}
