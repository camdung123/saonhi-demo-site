/**
 * Created by Nofear on 3/19/2019.
 */


(function () {
    cc.ToggleSetValue = cc.Class({
        "extends": cc.Component,
        properties: {
            lbActive: cc.Label,
            lbDeActive: cc.Label,
			USDT1: cc.Sprite,
			USDT2: cc.Sprite,
			USDT3: cc.Sprite,
			USDT4: cc.Sprite,
        },

        setValue: function (value) {
			if (value === 'USDT1'){
				 this.USDT1.node.active = true;
					this.lbActive.string = value;
                    this.lbDeActive.string = value;
			}
			if (value === 'USDT2'){
				 this.USDT2.node.active = true;
					this.lbActive.string = value;
                    this.lbDeActive.string = value;
			}
			if (value === 'USDT3'){
				 this.USDT3.node.active = true;
					this.lbActive.string = value;
                    this.lbDeActive.string = value;
			}
			if (value === 'USDT4'){
				 this.USDT4.node.active = true;
					this.lbActive.string = value;
                    this.lbDeActive.string = value;
			}
			else{
				
			}
            
        },

        update: function (dt) {
            //console.log(this.node.position);
        }


    });
}).call(this);

