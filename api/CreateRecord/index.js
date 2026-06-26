module.exports = async function (context, req) {
  const body = req.body || {};

  if (!body.applicationNumber || !body.examinerName || !body.content) {
    context.res = {
      status: 400,
      headers: {
        "Content-Type": "application/json"
      },
      body: {
        message: "入力項目が不足しています。"
      }
    };
    return;
  }

  context.res = {
    status: 200,
    headers: {
      "Content-Type": "application/json"
    },
    body: {
      message: "登録しました。",
      record: {
        applicationNumber: body.applicationNumber,
        examinerName: body.examinerName,
        content: body.content,
        createdAt: new Date().toISOString()
      }
    }
  };
};
