module.exports = async function (context, req) {
  const records = [
    {
      applicationNumber: "2024-123456",
      examinerName: "山田 太郎",
      content: "初回応対。補正内容について確認。",
      createdAt: "2026-06-17"
    },
    {
      applicationNumber: "2024-888888",
      examinerName: "佐藤 花子",
      content: "電話にて応対結果を確認。",
      createdAt: "2026-06-18"
    }
  ];

  context.res = {
    status: 200,
    headers: {
      "Content-Type": "application/json"
    },
    body: {
      records
    }
  };
};
