// 初始化Flutter并通过应用状态作用域启动途遇生活。 / Initialize Flutter and start TuyuLife through the application-state scope.

import 'package:flutter/widgets.dart';
import 'package:tuyulife/app/app.dart';
import 'package:tuyulife/app/app_scope.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const TuyuLifeScope(child: TuyuLifeApp()));
}
