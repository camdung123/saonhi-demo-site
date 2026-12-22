/**
 * Dev edit by Vn1102 telegram @vn1102_dev on 3/15/2019.
 */

var helper = require('Helper');
(function () {
    cc.BankingView = cc.Class({
        "extends": cc.Component,
        properties: {
            nodeStep1: cc.Node,
           // nodeStep2: cc.Node,
           // nodeHelp: cc.Node,

           // nodeLogoUSDTs: [cc.Node],

            //step1
			coppystk: cc.Node,
			//coppyname: cc.Node,
            toggleChooseValue: cc.ToggleChooseValue,
            lbSelectedBank: cc.Label,
            animationMenuBank: cc.Animation,
            editBoxValue: cc.EditBox,
			editBoxtentk: cc.EditBox,
			editBoxnoidung: cc.EditBox,
          //  editBoxCaptcha: cc.EditBox,
            lbMoney: cc.Label,
           // imageUrlCaptcha: cc.ImageUrl,
            btnConfirm: cc.Button,
           // lbConfirms: [cc.Label],

            //step2
           // lbInfoBank: cc.Label,
            lbInfoBankAccountNumber: cc.Label,
            lbInfoBankAccountName: cc.Label,
           // lbInfoMoney: cc.Label,
            //lbInfoTranID: cc.Label,

           // lbMinimum: cc.Label,
           // lbMaximum: cc.Label,
           // lbRate: cc.Label,

            //lbRule: cc.Label,
            //lbRule2: cc.Label,
        },

        onLoad: function () {
            this.animOpenName = 'showDropdownMenu';
            this.animCloseName = 'hideDropdownMenu';
            this.contentChuyen = "dantri " + cc.LoginController.getInstance().getLoginResponse().AccountName;

            // cc.TopupController.getInstance().setTopupView(this);

            // this.editBoxValue.placeholder = 'Số ' + cc.Config.getInstance().currency() + ' muốn nạp';
           
            cc.PopupController.getInstance().showBusy();
            this.getListTopupBank();
        },

        onEnable: function () {
            this.animationMenuBank.node.scaleY = 0;
          //  this.getCaptcha();
            this.resetInput();

            //3s click confirm 1 lan
            this.isTimerConfirm = false;
            this.timerConfirm = 0;
            this.timePerConfirm = 3;
            this.processTimeConfirm();

            this.nodeStep1.active = true;
            //this.nodeStep2.active = false;
           // this.nodeHelp.active = false;

            if (cc.Config.getInstance().getServiceId() === cc.ServiceId.BLOCK_BUSTER_3) {
               // this.activateLogo(true);
                // switch (cc.ShopController.getInstance().getChargeDefault()) {
                //     case 'CARD':
                //         this.activateLogo(true);
                //         break;
                //     case 'BANK':
                //         this.activateLogo(true);
                //         break;
                //     default:
                //         this.activateLogo(false);
                // }
            } else {
               // this.activateLogo(false);
            }
        },

        update: function (dt) {
            if (this.isTimerConfirm) {
                this.timerConfirm -= dt;

                this.processTimeConfirm();
            }
        },

        activateLogo: function (enabled) {
            this.nodeLogoUSDTs.forEach(function (nodeLogo) {
               nodeLogo.active = enabled;
            });
        },

        getListTopupBank: function () {
            var getListTopupBankCommand = new cc.GetListTopupBankCommand;
            getListTopupBankCommand.execute(this);
        },
		

       onGetListTopupBankResponse: function (response) {
            cc.BankController.getInstance().setResponseTopupBanks(response);
          

            if (response.Type) {
                this.type = response.Type;
            }
             var list = response.Banks;

            this.toggleChooseValue.resetListChooseValue();

            var self = this;
            var posY = -35;// Vi tri dau tien cua Item -> fix bug
            var index = 0;
            list.forEach(function (bank) {
                self.toggleChooseValue.initializeToggleChooseValue(
                    self,
                    "BankingView",
                    "selectBankEvent",
                    bank,
                    bank.OperatorName,
                    posY
                );
                //if (index === 0) {
                //    self.setLBSelectedBank(bank);
                //}
                //index++;

                //Moi phan tu cac nhau 50 (do ko dung layout de fix bug)
                posY -= 50;
            })
        },


        activeTimeConfirm: function () {
            this.isTimerConfirm = true;
            this.timerConfirm = this.timePerConfirm;
        },

        processTimeConfirm: function () {
            if (this.timerConfirm <= 0) {
                this.isTimerConfirm = false;
                this.btnConfirm.interactable = true;

               // this.lbConfirms.forEach(function (lbConfirm) {
                   // lbConfirm.string = 'Lấy thông tin';
               // });
            } else {
                var self = this;
                var time = Math.round(self.timerConfirm);
                this.isTimerConfirm = true;
                this.btnConfirm.interactable = false;
             //   this.lbConfirms.forEach(function (lbConfirm) {
                  //  lbConfirm.string = time;
               // });
            }
        },

        resetScale: function () {
            this.animationMenuBank.node.scaleY = 0;
            this.animationMenuBank.node.opacity = 255;
        },

        restoreScale: function () {
            this.animationMenuBank.node.scaleY = 1;
            this.animationMenuBank.node.opacity = 0;
        },

        resetInput: function () {
            if (this.editBoxValue) {
                this.editBoxValue.string = '';
                //this.lbMoney.string = 'Số tiền nhận được: ' + '0';
            }
        },

        getCaptcha: function () {
            var getCaptchaCommand = new cc.GetCaptchaCommand;
            getCaptchaCommand.execute(this);
        },

         setLBSelectedBank: function (bank) {
            this.lbSelectedBank.string = bank.OperatorName;
			var banks = bank.BankItems;
            if (banks !== null && banks !== undefined) {
                this.lbInfoBankAccountNumber.string = banks[0].BankNumber;
                this.lbInfoBankAccountName.string = banks[0].BankName;
            } else {
               cc.PopupController.getInstance().showMessage('Bảo Trì!');
            }
           // this.lbInfoTranID.string = this.contentChuyen;
			this.bankCode = bank.OperatorName;
			this.BankNumber = banks[0].BankNumber;
			this.BankAccName = banks[0].BankName;	
           // this.coppyname.active = true;
            this.coppystk.active = true;			
        },

        selectBank: function (value) {
            this.bankType = value;
        },

        onGetCaptchaResponse: function (response) {
            if (this.imageUrlCaptcha)
                this.imageUrlCaptcha.get('data:image/png;base64,' + cc.Tool.getInstance().removeStr(response[1], '\r\n'));
        },

        onChargeBankResponse: function (response) {
            //if (response.Message)
            //    cc.PopupController.getInstance().showMessage(response.Message);
            //else if (response.Description)
            //    cc.PopupController.getInstance().showMessage(response.Description);
            //else {
			if(response != null){
                var orders = response.Orders;
                this.orders = orders;
                this.banks = orders.List;

                //this.lbInfoBank.string = orders.List.ID;
                this.lbInfoBankAccountNumber.string = orders.List.BankNumber;
                this.lbInfoBankAccountName.string = orders.List.BankName;
                //this.lbInfoMoney.string = cc.Tool.getInstance().formatNumber(orders.Amount);
				var macode = helper.randomStringABC(5);
				var name = cc.LoginController.getInstance().getLoginResponse();
				//this.lbInfoTranID.string = "Btc "+macode+name.AccountName;
               // this.lbInfoTranID.string = orders.List.code+" "+macode+name.AccountName;
                //HH:MM ngày DDMMYY
                //var lateTime = cc.Tool.getInstance().getLocalDateNow3(-2);
                //this.lbRule2.string = 'Hãy chuyển tiền vào tài khoản ngân hàng theo nội dung bên dưới.\nThời gian chuyển chậm nhất ' + lateTime + ' (2 giờ).'
            }

            //cc.PopupController.getInstance().showMessage('Gửi yêu cầu nạp thành công.');

            //this.getCaptcha();
            this.resetInput();
        },

        onChargeBankResponseError: function (response) {
            if (response.Description)
                cc.PopupController.getInstance().showMessageError(response.Description);
            else
                cc.PopupController.getInstance().showMessageError(response.Message, response.ResponseCode);

           // this.getCaptcha();
            //nap that bai thi reset captcha
            //this.editBoxCaptcha.string = '';
        },

        copyBankClicked: function () {

        },

        copyBankAccountNumberClicked: function () {
            if(cc.Tool.getInstance().copyToClipboard(this.lbInfoBankAccountNumber.string)) {
                cc.PopupController.getInstance().showMessage('Đã sao chép địa chỉ ví USDT (TRC20)');
            }
        },

        copyBankAccountNameClicked: function () {
            if(cc.Tool.getInstance().copyToClipboard(this.lbInfoBankAccountName.string)) {
                cc.PopupController.getInstance().showMessage('Đã sao chép tên tài khoản.');
            }
        },

        copyMoneyValueClicked: function () {

        },

        copyTranIDClicked: function () {
			
            if(this.banks != null && cc.Tool.getInstance().copyToClipboard(this.lbInfoTranID.string)) {
                cc.PopupController.getInstance().showMessage('Đã sao chép nội dung chuyển khoản.');
            }
        },

        onEditingValueChanged: function () {
            var val = cc.Tool.getInstance().removeDot(this.editBoxValue.string);
            this.editBoxValue.string = cc.Tool.getInstance().formatNumber(val);
        },

        onEditingValueDidEnd: function () {
            var val = cc.Tool.getInstance().removeDot(this.editBoxValue.string);
            this.editBoxValue.string = cc.Tool.getInstance().formatNumber(val);

        },
		 onEditingValueChanged: function () {
            var val = cc.Tool.getInstance().removeDot(this.editBoxValue.string);
            this.editBoxValue.string = cc.Tool.getInstance().formatNumber(val);

           
            var receive = Math.round(val * 24000);

            this.lbMoney.string = 'Số Coin nhận được: ' + cc.Tool.getInstance().formatNumber(receive);
        },


        openMenuBankClicked: function () {
            this.animationMenuBank.play(this.animOpenName);
        },

        hideMenuBankClicked: function () {
            this.animationMenuBank.play(this.animCloseName);
        },

        selectBankEvent: function(event, data) {
			this.bankCode = data.bankCode;
            this.selectBank(data.BankName);
            this.setLBSelectedBank(data);
            this.animationMenuBank.play(this.animCloseName);
			
        },

        chooseBankClicked: function (event, data) {
            this.selectBank(data.toString());
            this.setLBSelectedBank(data.toString());
        },

        refreshCaptchaClicked: function () {
            this.getCaptcha();
        },

        historyClicked: function () {
            cc.LobbyController.getInstance().createHistoryView(cc.HistoryTab.BANK);
        },

        continueClicked: function () {
            this.nodeStep1.active = true;
            this.nodeStep2.active = false;
            this.resetInput();
        },

        topupClicked: function () {
            this.amount = cc.Tool.getInstance().removeDot(this.editBoxValue.string);
           // this.captcha = this.editBoxCaptcha.string;
            if (this.lbSelectedBank.string === 'CHỌN VÍ NẠP') {
                cc.PopupController.getInstance().showMessage('Vui lòng chọn Ví nạp!');
                return;
            }
			 if (this.editBoxtentk.string === '' || this.editBoxValue.string === '') {
                cc.PopupController.getInstance().showMessage('Bạn Cần Nhập Đầy Đủ Thông Tin!');
                return;
            }
			if (this.editBoxnoidung === ''){
				cc.PopupController.getInstance().showMessage('Vui Lòng Nhập Nội Dung!');
                return;
			}
            if (this.amount < 10) {
                cc.PopupController.getInstance().showMessage('Nạp tối thiểu 10 USDT');
                return;
            }
			//console.log(this.editBoxnoidung.string);
        this.VarNganHang = this.lbSelectedBank.string;
        this.VarSoTk = this.lbInfoBankAccountNumber.string;
        this.VarNameTk = this.lbInfoBankAccountName.string;
		this.VarNguoigui = this.editBoxtentk.string;
        this.VarAmount = helper.getOnlyNumberInString(this.editBoxValue.string);
		this.VarCodeValue =  this.editBoxnoidung.string;
        this.VarBankName = this.lbSelectedBank.string;
	
            var Naptienbanking = new cc.Naptienbanking;
            Naptienbanking.execute(this);
            this.activeTimeConfirm();
        },
    onNaptienbankingResponse:function(data){
        cc.PopupController.getInstance().showMessage(data.Message);
    },
    onNaptienbankingResponseError:function(data){
        cc.PopupController.getInstance().showMessageError(data.Message);
    },
        helpClicked: function () {
            // this.nodeHelp.active = true;
        },

        closeHelpClicked: function () {
            this.nodeHelp.active = false;
        },
    });
}).call(this);
