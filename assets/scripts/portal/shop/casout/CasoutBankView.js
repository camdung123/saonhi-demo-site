
var BrowserUtil = require('BrowserUtil');
var helper      = require('Helper');

cc.Class({
    extends: cc.Component,

    properties: {
		animationMenuBank: cc.Animation,
		moreHinhThuc:  cc.Node,
		labelHinhthuc: cc.Label,
		hinhThuc:      '',
       // editBank:   cc.EditBox,
        //editNumber: cc.EditBox,
        editName:   cc.EditBox,
       // editBranch: cc.EditBox,
        editRut:    cc.EditBox,
		 CoinCasout:cc.Label,
		 lbMoney: cc.Label,
    },
    init(){
        var self = this;
        this.editboxs = [this.editName, this.editRut];
        this.keyHandle = function(t) {
            return t.keyCode === cc.macro.KEY.tab ? (self.isTop() && self.changeNextFocusEditBox(),
                t.preventDefault && t.preventDefault(),
                !1) : t.keyCode === cc.macro.KEY.enter ? (BrowserUtil.focusGame(), self.onNapClick(),
                t.preventDefault && t.preventDefault(),
                !1) : void 0
        }
    },
    onEnable: function () {
        cc.sys.isBrowser && this.addEvent();
		  this.bankSelect = [];
    },
    onDisable: function () {
        cc.sys.isBrowser && this.removeEvent();
		this.moreHinhThuc.active = false;
        this.clean();
    },
	toggleHinhThuc: function(){
        this.moreHinhThuc.active = !this.moreHinhThuc.active;
    },
	hinhThucSelect: function(event, select){
        
        event.target.parent.children.forEach(function(obj){
            if (obj.name === select) {
                obj.children[0].active = true;
                this.labelHinhthuc.string = obj.children[1].getComponent(cc.Label).string;
				this.bankSelect = obj.children[1].getComponent(cc.Label).string;
            }else{
                obj.children[0].active = true;
            }
            this.moreHinhThuc.active = false;
        }.bind(this));
    },
    addEvent: function() {
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        for (var t in this.editboxs) {
            BrowserUtil.getHTMLElementByEditBox(this.editboxs[t]).addEventListener("keydown", this.keyHandle, !1)
        }
    },
    removeEvent: function() {
        for (var t in this.editboxs) {
            BrowserUtil.getHTMLElementByEditBox(this.editboxs[t]).removeEventListener("keydown", this.keyHandle, !1)
        }
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    },
    onKeyDown: function (event) {
        switch(event.keyCode) {
            case cc.macro.KEY.tab:
                this.isTop() && this.changeNextFocusEditBox();
                break;
            case cc.macro.KEY.enter:
                this.isTop() && this.onNapClick();
        }
    },
    changeNextFocusEditBox: function() {
        for (var t = !1, e = 0, i = this.editboxs.length; e < i; e++){
            if (BrowserUtil.checkEditBoxFocus(this.editboxs[e])) {
                BrowserUtil.focusEditBox(this.editboxs[e]);
                t = !0;
                break
            }
        }
        !t && 0 < this.editboxs.length && BrowserUtil.focusEditBox(this.editboxs[0]);
    },
    isTop: function() {
        return !cc.RedT.inGame.notice.node.active && !cc.RedT.inGame.loading.active;
    },
    clean: function(){
        this.editRut.string = '';
    },
   
	
	onSubmit : function(){
        if (this.bankSelect.length == 0) {
            cc.PopupController.getInstance().showMessage('Vui lòng nhập chọn Ví Rút Tiền');
            return;
        }
       
        if (this.editName.string === '') {
            cc.PopupController.getInstance().showMessage('Vui lòng nhập Địa Chỉ Ví USDT của bạn');
            return;
        }
        
        if (this.editRut.string === '') {
            cc.PopupController.getInstance().showMessage('Vui lòng nhập số tiền cần rút');
            return;
        }
		//var magd = helper.randomString(7);
        this.VarViusdt = this.editName.string;
        this.VarAmount = helper.getOnlyNumberInString(this.editRut.string);
		//this.VarCodeValue =  "widthdraw"+magd;
        this.VarLoaivi = this.labelHinhthuc.string;
        var  CastoutBankChargeOut = new  cc.CastoutBankChargeOut();
        CastoutBankChargeOut.execute(this);
		
    },
	 onEditingValueChanged: function () {
            var val = cc.Tool.getInstance().removeDot(this.editRut.string);
            this.editRut.string = cc.Tool.getInstance().formatNumber(val);

           
            var receive = cc.Tool.getInstance().take_decimal_number((val/24000),3);
            if (val > 0){
				this.lbMoney.string = 'Số USDT nhận được: '  + receive;
			}
            
        },
    onCastoutBankChargeOutResponse:function(data){
        cc.PopupController.getInstance().showMessage(data.Message);
    },
    onCastoutBankChargeOutResponseError:function(data){
        cc.PopupController.getInstance().showMessageError(data.Message);
    },
	  onTotalAmount:function(){
        let coin = this.editRut.string;
        coin = parseFloat(coin); 
        this.CoinCasout.string =  cc.Tool.getInstance().formatNumber(coin);
    }
});
