/**
 * Created by Nofear on 3/19/2019.
 */


(function () {
    cc.Setvaluethecaoo = cc.Class({
        "extends": cc.Component,
        properties: {
            lbActive: cc.Label,
            lbDeActive: cc.Label,
			//tennhamang: cc.Label,
			
        },
         
        setValue: function (value) {
		   
           // this.tennhamang.string = cc.Tool.getInstance().formatNumber(this.cardSelect.CardValue);
            this.lbActive.string = "Thẻ cào "+value;
            this.lbDeActive.string = "Thẻ cào "+value;
			//this.setLBCardValue();
        },
       
        update: function (dt) {
            //console.log(this.node.position);
        }


    });
}).call(this);