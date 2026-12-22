/**
 * Created by Nofear on 3/15/2019.
 */

var netConfig = require('NetConfig');

(function () {
    cc.ChangePassView = cc.Class({
        "extends": cc.Component,
        properties: {
            editBoxOldPassword: cc.EditBox,
            editBoxNewPassword: cc.EditBox,
            editBoxRePassword: cc.EditBox,
          //  lbError: cc.Label,

           
          
        },

        onLoad: function () {
            this.isTimer = false;
            this.timer = 0;
            this.updateInterval = 1;
            this.updateTimer = 0;
          
			 this.animation = this.node.getComponent(cc.Animation);
        },

        onEnable: function () {
            //this.lbError.string = '';
          //  this.getCaptcha();
           // this.timer = parseInt(cc.Tool.getInstance().getItem("@TimeGetOTPChangePass"));
            //this.processTimeOTPButton();
            this.animation.play('openPopup');
            var loginResponse = cc.LoginController.getInstance().getLoginResponse();

        },

        onDisable: function () {
           // cc.Tool.getInstance().setItem("@TimeGetOTPChangePass", Math.round(this.timer));
        },

        onDestroy: function () {
           // cc.Tool.getInstance().setItem("@TimeGetOTPChangePass", Math.round(this.timer));
        },

      
        onChangePasswordResponse: function (response) {
            cc.PopupController.getInstance().showMessage(response.Message, response.ResponseCode);
            //this.getCaptcha();
        },

        onChangePasswordResponseError: function (response) {
			cc.PopupController.getInstance().showMessage(response.Message, response.ResponseCode);
          //  this.lbError.string = response.Message;
           // this.getCaptcha();
        },


        changePasswordClicked: function () {
           // this.lbError.string = '';

            this.oldPass = this.editBoxOldPassword.string;
            this.newPass = this.editBoxNewPassword.string;
            this.rePassword = this.editBoxRePassword.string;
            //this.captcha = this.editBoxCaptcha.string;
            this.otp = '12345';

            if (this.oldPass === '') {
				cc.PopupController.getInstance().showMessage('Vui lòng nhập mật khẩu cũ');
               // this.lbError.string = 'Vui lòng nhập mật khẩu cũ';
                return;
            }

            if (this.newPass === '') {
				cc.PopupController.getInstance().showMessage('Vui lòng nhập mật khẩu mới');
               // this.lbError.string = 'Vui lòng nhập mật khẩu mới';
                return;
            }

            if (this.rePassword === '') {
				cc.PopupController.getInstance().showMessage('Vui lòng nhập lại mật khẩu mới');
               // this.lbError.string = 'Vui lòng nhập lại mật khẩu mới';
                return;
            }
            if (this.rePassword !== this.newPass) {
				 cc.PopupController.getInstance().showMessage('Nhập lại mật khẩu không khớp');
              //  this.lbError.string = 'Nhập lại mật khẩu không khớp';
                return;
            }

           

           

            var changePasswordCommand = new cc.ChangePasswordCommand;
            changePasswordCommand.execute(this);
        },
		backClicked: function () {
            //this.showRegister(false);
            this.animation.play('closePopup');
            var self = this;
            var delay = 0.12;
            cc.director.getScheduler().schedule(function () {
                self.animation.stop();
                if (self.isOpenFromLobby) {
                    cc.LobbyController.getInstance().destroySecurityView();
                } else
                    self.node.active = false;
            }, this, 1, 0, delay, false);
        },

       
      
    });
}).call(this);
