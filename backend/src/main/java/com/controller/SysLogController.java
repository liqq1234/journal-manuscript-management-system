package com.controller;

import java.util.Arrays;
import java.util.Map;
import javax.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.entity.SysLogEntity;
import com.service.SysLogService;
import com.utils.PageUtils;
import com.utils.R;
import com.utils.MPUtil;

/**
 * 系统日志
 */
@RestController
@RequestMapping("/syslog")
public class SysLogController {
    @Autowired
    private SysLogService sysLogService;

    /**
     * 后端列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params, SysLogEntity syslog, HttpServletRequest request){
        EntityWrapper<SysLogEntity> ew = new EntityWrapper<SysLogEntity>();
        PageUtils page = sysLogService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, syslog), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        SysLogEntity syslog = sysLogService.selectById(id);
        return R.ok().put("data", syslog);
    }

    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids){
        sysLogService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }
}
