// Learn cc.Class:
//  - [Chinese] https://docs.cocos.com/creator/manual/zh/scripting/class.html
//  - [English] http://docs.cocos2d-x.org/creator/manual/en/scripting/class.html
// Learn Attribute:
//  - [Chinese] https://docs.cocos.com/creator/manual/zh/scripting/reference/attributes.html
//  - [English] http://docs.cocos2d-x.org/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - [Chinese] https://docs.cocos.com/creator/manual/zh/scripting/life-cycle-callbacks.html
//  - [English] https://www.cocos2d-x.org/docs/creator/manual/en/scripting/life-cycle-callbacks.html
var helper = require('Helper');
cc.Class({
    extends: cc.Component,

    properties: {
        animationMenuOTP:cc.Animation,
        Phone:cc.EditBox,
        Amount:cc.EditBox,
        Name:cc.EditBox,
       
        lbCasoutCoin:cc.Label,
    },

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {},

    start () {

    },
    onLoad: function () {
        this.rate = 0;
        this.isTimer = false;
        this.timer = 0;
       // this.timePerGetOTP = 120;
        this.updateInterval = 1;
        this.updateTimer = 0;
      
    },
    onSubmit : function(){
        if (this.Phone.string === '') {
            cc.PopupController.getInstance().showMessage('Vui lòng nhập Số điện thoại Momo');
            return;
        }
     
        if (this.Amount.string === '') {
            cc.PopupController.getInstance().showMessage('Vui lòng nhập số ' + cc.Config.getInstance().currency() + ' cần rút');
            return;
        }
		var magd = helper.randomString(7);
		//console.log(magd);
        this.VarCodeValue =  "WithdrawMomo_K"+magd;
        this.VarPhone = this.Phone.string;
        this.VarName = this.Name.string;
        this.VarAmount = this.Amount.string;
        var  CastoutMomoChargeOut = new  cc.CastoutMomoChargeOut();
        CastoutMomoChargeOut.execute(this);
    },
    onEnable: function () {
        var CastoutGetMomo = new  cc.CastoutGetMomo;
        CastoutGetMomo.execute(this);
     },
    onGetMomoResponse:function(data){
        this.rate = data.Rate;
    },
    onGetMomoError:function(data){
      
    },
    onCastoutMomoChargeOutResponse:function(data){
        cc.PopupController.getInstance().showMessage(data.Message);
    },
    onCastoutMomoChargeOutResponseError:function(data){
       
        cc.PopupController.getInstance().showMessageError(data.Message);
    },
   
  
    onTotalAmount:function(){
        let coin = this.Amount.string;
        coin = parseFloat(coin); 
        this.lbCasoutCoin.string =  cc.Tool.getInstance().formatNumber(coin + this.rate*coin/100);
    }
    // update (dt) {},
});
